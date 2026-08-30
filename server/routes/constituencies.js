import { Router } from "express";

import Constituency from "../models/Constituency.js";
import Term from "../models/Term.js";
import Project from "../models/Project.js";

const router = Router();

/*
 * GET /api/constituencies
 *
 * Search constituencies by:
 * - name
 * - district
 * - locality
 */
router.get("/", async (req, res, next) => {
  try {
    const q = req.query.q?.trim();

    const filter = q
      ? {
          $or: [
            {
              name: {
                $regex: q,
                $options: "i",
              },
            },
            {
              district: {
                $regex: q,
                $options: "i",
              },
            },
            {
              state: {
                $regex: q,
                $options: "i",
              },
            },
            {
              localities: {
                $regex: q,
                $options: "i",
              },
            },
          ],
        }
      : {};

    const items = await Constituency.find(filter)
      .sort({
        state: 1,
        district: 1,
        type: 1,
        name: 1,
      })
      .limit(50)
      .lean();

    const results = items.map((item) => {
      const matchingLocality = q
        ? (item.localities || []).find(
            (locality) =>
              locality
                .toLowerCase()
                .includes(q.toLowerCase())
          )
        : null;

      return {
        ...item,
        matchedLocality: matchingLocality || null,
      };
    });

    res.json(results);
  } catch (error) {
    next(error);
  }
});

/*
 * GET /api/constituencies/:slug
 *
 * Supports:
 *
 * /jalgaon-jamod
 * /buldhana
 * /shegaon
 *
 * For a locality such as Shegaon, resolve the
 * actual Assembly + Lok Sabha constituencies.
 */
router.get("/:slug", async (req, res, next) => {
  try {
    const requestedSlug = req.params.slug
      .trim()
      .toLowerCase();

    if (!requestedSlug) {
      return res.status(400).json({
        message: "A constituency slug is required.",
      });
    }

    /*
     * ----------------------------------------------------
     * 1. Try to find an actual constituency by slug.
     *
     * Examples:
     * /jalgaon-jamod
     * /buldhana
     * ----------------------------------------------------
     */
    let constituency = await Constituency.findOne({
      slug: requestedSlug,
    }).lean();

    /*
     * ----------------------------------------------------
     * 2. If no constituency exists with this slug,
     *    try resolving the slug as a locality.
     *
     * Example:
     * /shegaon
     *
     * Shegaon is a locality, so resolve it to the
     * Assembly constituency whose localities contain it.
     * ----------------------------------------------------
     */
    let isLocalityLookup = false;
    let localityName = null;

    if (!constituency) {
      const localityQuery = requestedSlug
        .replace(/-/g, " ")
        .trim();

      constituency = await Constituency.findOne({
        type: "ASSEMBLY",
        localities: {
          $elemMatch: {
            $regex: `^${localityQuery}$`,
            $options: "i",
          },
        },
      }).lean();

      if (constituency) {
        isLocalityLookup = true;

        localityName =
          (constituency.localities || []).find(
            (locality) =>
              locality.toLowerCase() ===
              localityQuery.toLowerCase()
          ) || localityQuery;
      }
    }

    /*
     * ----------------------------------------------------
     * 3. Nothing found.
     * ----------------------------------------------------
     */
    if (!constituency) {
      return res.status(404).json({
        message: "Constituency or locality not found.",
      });
    }

    /*
     * ----------------------------------------------------
     * 4. Resolve the corresponding Lok Sabha constituency.
     *
     * If the requested record itself is Lok Sabha,
     * it is already the Lok Sabha constituency.
     *
     * Otherwise, for an Assembly constituency, look for
     * the corresponding Lok Sabha record in the same
     * district whose localities overlap.
     *
     * This is acceptable for the current pilot.
     *
     * Later:
     * Add an explicit lokSabhaConstituencyId field to the
     * Assembly constituency model.
     * ----------------------------------------------------
     */
    let lokSabha = null;

    if (constituency.type === "LOKSABHA") {
      lokSabha = constituency;
    } else {
      const localities = constituency.localities || [];

      const lokSabhaQuery = {
        type: "LOKSABHA",
        district: constituency.district,
      };

      if (localities.length > 0) {
        lokSabhaQuery.localities = {
          $in: localities,
        };
      }

      lokSabha = await Constituency.findOne(
        lokSabhaQuery
      ).lean();
    }

    /*
     * ----------------------------------------------------
     * 5. Get all Assembly terms.
     *
     * Populate politician so the frontend receives:
     *
     * term.politicianId.name
     * term.politicianId.slug
     * term.politicianId.party
     * ----------------------------------------------------
     */
    const assemblyTerms = await Term.find({
      constituencyId: constituency._id,
      office: "MLA",
    })
      .populate("politicianId")
      .sort({
        electionYear: -1,
      })
      .lean();

    /*
     * ----------------------------------------------------
     * 6. Determine the representative for the current
     *    Assembly term.
     *
     * Prefer CURRENT.
     * If current data isn't available yet, use latest.
     * ----------------------------------------------------
     */
    const currentAssemblyTerms =
      assemblyTerms.filter(
        (term) => term.status === "CURRENT"
      );

    const latestAssemblyTerms =
      currentAssemblyTerms.length > 0
        ? currentAssemblyTerms
        : assemblyTerms.length > 0
          ? [assemblyTerms[0]]
          : [];

    /*
     * ----------------------------------------------------
     * 7. Get all Lok Sabha terms.
     * ----------------------------------------------------
     */
    let lokSabhaTerms = [];

    if (lokSabha) {
      lokSabhaTerms = await Term.find({
        constituencyId: lokSabha._id,
        office: "MP",
      })
        .populate("politicianId")
        .sort({
          electionYear: -1,
        })
        .lean();
    }

    /*
     * ----------------------------------------------------
     * 8. Determine the current/latest Lok Sabha
     *    representative.
     * ----------------------------------------------------
     */
    const currentLokSabhaTerms =
      lokSabhaTerms.filter(
        (term) => term.status === "CURRENT"
      );

    const latestLokSabhaTerms =
      currentLokSabhaTerms.length > 0
        ? currentLokSabhaTerms
        : lokSabhaTerms.length > 0
          ? [lokSabhaTerms[0]]
          : [];

    /*
     * ----------------------------------------------------
     * 9. Get projects associated with the constituency
     *    and/or its corresponding Lok Sabha constituency.
     * ----------------------------------------------------
     */
    const constituencyIds = [
      constituency._id,
      lokSabha?._id,
    ].filter(Boolean);

    const projects =
      constituencyIds.length > 0
        ? await Project.find({
            constituencyIds: {
              $in: constituencyIds,
            },
          })
            .populate("sourceIds")
            .sort({
              createdAt: -1,
            })
            .limit(100)
            .lean()
        : [];

    /*
     * ----------------------------------------------------
     * 10. Calculate project statistics.
     * ----------------------------------------------------
     */
    const projectStats = {
      total: projects.length,

      completed: projects.filter(
        (project) =>
          project.status === "COMPLETED"
      ).length,

      ongoing: projects.filter(
        (project) =>
          project.status === "ONGOING"
      ).length,

      delayed: projects.filter(
        (project) =>
          project.status === "DELAYED"
      ).length,

      announced: projects.filter(
        (project) =>
          project.status === "ANNOUNCED"
      ).length,

      sanctioned: projects.filter(
        (project) =>
          project.status === "SANCTIONED"
      ).length,
    };

    /*
     * ----------------------------------------------------
     * 11. Determine the name shown to the user.
     *
     * /shegaon
     * → "Shegaon"
     *
     * /jalgaon-jamod
     * → "Jalgaon (Jamod)"
     * ----------------------------------------------------
     */
    const locationName = isLocalityLookup
      ? localityName
      : constituency.name;

    /*
     * ----------------------------------------------------
     * 12. Return the complete constituency payload.
     * ----------------------------------------------------
     */
    return res.json({
      location: {
        name: locationName,
        district: constituency.district,
        state: constituency.state,
      },

      assembly:
        constituency.type === "ASSEMBLY"
          ? constituency
          : null,

      lokSabha,

      representatives: {
        assembly: latestAssemblyTerms,
        lokSabha: latestLokSabhaTerms,
      },

      history: {
        assembly: assemblyTerms,
        lokSabha: lokSabhaTerms,
      },

      projects,

      projectStats,

      meta: {
        isLocalityLookup,
        requestedSlug,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;