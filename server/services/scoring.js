const clamp = (value, min = 0, max = 10) =>
  Math.min(Math.max(value, min), max);

/**
 * Convert a metric into a 0–10 score relative to a benchmark.
 *
 * This is intentionally a simple V0.1 scoring method.
 * The methodology will evolve as more verified data becomes available.
 */
function benchmarkScore(value, benchmark, direction = 'higher') {
  if (
    typeof value !== 'number' ||
    typeof benchmark !== 'number' ||
    benchmark <= 0 ||
    value < 0
  ) {
    return null;
  }

  let ratio;

  if (direction === 'lower') {
    if (value === 0) return 10;
    ratio = benchmark / value;
  } else {
    ratio = value / benchmark;
  }

  return clamp(ratio * 5);
}

/**
 * Calculate a weighted average using only available metrics.
 *
 * Missing metrics are excluded rather than treated as zero.
 */
function weightedAverage(items) {
  const available = items.filter(
    (item) =>
      typeof item.score === 'number' &&
      typeof item.weight === 'number'
  );

  if (!available.length) {
    return null;
  }

  const totalWeight = available.reduce(
    (sum, item) => sum + item.weight,
    0
  );

  if (!totalWeight) {
    return null;
  }

  return (
    available.reduce(
      (sum, item) => sum + item.score * item.weight,
      0
    ) / totalWeight
  );
}

function findMetric(metrics, name) {
  return metrics.find(
    (metric) =>
      metric.metric === name &&
      metric.verified === true
  );
}

function getBenchmark(metric) {
  return (
    metric?.benchmark?.stateAverage ??
    metric?.benchmark?.nationalAverage ??
    null
  );
}

function calculateLegislative(metrics) {
  const attendance = findMetric(
    metrics,
    'attendancePercentage'
  );

  const questions = findMetric(
    metrics,
    'questionsAsked'
  );

  const debates = findMetric(
    metrics,
    'debates'
  );

  const bills = findMetric(
    metrics,
    'bills'
  );

  return weightedAverage([
    {
      score: attendance
        ? benchmarkScore(
            attendance.value,
            getBenchmark(attendance)
          )
        : null,
      weight: 40,
    },

    {
      score: questions
        ? benchmarkScore(
            questions.value,
            getBenchmark(questions)
          )
        : null,
      weight: 30,
    },

    {
      score: debates
        ? benchmarkScore(
            debates.value,
            getBenchmark(debates)
          )
        : null,
      weight: 20,
    },

    {
      score: bills
        ? benchmarkScore(
            bills.value,
            getBenchmark(bills)
          )
        : null,
      weight: 10,
    },
  ]);
}

function calculateDevelopment(_metrics) {
  return null;
}

function calculatePublicMoney(_metrics) {
  return null;
}

function calculateRepresentation(_metrics) {
  return null;
}

function calculateTransparency(_metrics) {
  return null;
}

export function calculateScore(metrics = []) {
  const categories = {
    legislative: calculateLegislative(metrics),
    development: calculateDevelopment(metrics),
    publicMoney: calculatePublicMoney(metrics),
    representation: calculateRepresentation(metrics),
    transparency: calculateTransparency(metrics),
  };

  const categoryWeights = {
    legislative: 30,
    development: 25,
    publicMoney: 20,
    representation: 15,
    transparency: 10,
  };

  const availableCategories = Object.entries(categories)
    .filter(([, score]) => typeof score === 'number')
    .map(([category, score]) => ({
      category,
      score,
      weight: categoryWeights[category],
    }));

  /*
   * Do not produce an overall score until we have
   * enough independent categories to make it meaningful.
   *
   * V0.1 threshold: 3 of 5 categories.
   */
  const MINIMUM_CATEGORIES_FOR_OVERALL = 3;

  const overall =
    availableCategories.length >=
    MINIMUM_CATEGORIES_FOR_OVERALL
      ? weightedAverage(availableCategories)
      : null;

  return {
    overall:
      typeof overall === 'number'
        ? Number(overall.toFixed(1))
        : null,

    categories: Object.fromEntries(
      Object.entries(categories).map(
        ([category, score]) => [
          category,
          typeof score === 'number'
            ? Number(score.toFixed(1))
            : null,
        ]
      )
    ),

    coverage: {
      availableCategories: availableCategories.length,
      totalCategories: Object.keys(categories).length,
      percentage: Math.round(
        (availableCategories.length /
          Object.keys(categories).length) *
          100
      ),
    },

    methodologyVersion: '0.1',
  };
}