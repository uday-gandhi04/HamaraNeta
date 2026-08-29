const clamp = (value, min = 0, max = 10) =>
  Math.min(Math.max(value, min), max);

/**
 * Convert a metric into a 0–10 score using a peer benchmark.
 *
 * Higher values are assumed to be better unless `direction`
 * is explicitly set to "lower".
 */
function benchmarkScore(value, benchmark, direction = 'higher') {
  if (
    typeof value !== 'number' ||
    typeof benchmark !== 'number' ||
    benchmark <= 0
  ) {
    return null;
  }

  let ratio = value / benchmark;

  if (direction === 'lower') {
    ratio = benchmark / value;
  }

  return clamp(ratio * 5);
}

/**
 * Calculate a weighted average while ignoring unavailable metrics.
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

function calculateLegislative(metrics) {
  const attendance = metrics.find(
    (metric) => metric.metric === 'attendancePercentage'
  );

  const questions = metrics.find(
    (metric) => metric.metric === 'questionsAsked'
  );

  const debates = metrics.find(
    (metric) => metric.metric === 'debates'
  );

  const bills = metrics.find(
    (metric) => metric.metric === 'bills'
  );

  return weightedAverage([
    {
      score: attendance
        ? benchmarkScore(
            attendance.value,
            attendance.benchmark?.stateAverage ??
              attendance.benchmark?.nationalAverage
          )
        : null,
      weight: 40,
    },

    {
      score: questions
        ? benchmarkScore(
            questions.value,
            questions.benchmark?.stateAverage ??
              questions.benchmark?.nationalAverage
          )
        : null,
      weight: 30,
    },

    {
      score: debates
        ? benchmarkScore(
            debates.value,
            debates.benchmark?.stateAverage ??
              debates.benchmark?.nationalAverage
          )
        : null,
      weight: 20,
    },

    {
      score: bills
        ? benchmarkScore(
            bills.value,
            bills.benchmark?.stateAverage ??
              bills.benchmark?.nationalAverage
          )
        : null,
      weight: 10,
    },
  ]);
}

function calculateDevelopment(metrics) {
  // We don't have enough verified development metrics yet.
  return null;
}

function calculatePublicMoney(metrics) {
  // We don't have enough verified financial metrics yet.
  return null;
}

function calculateRepresentation(metrics) {
  // Representation metrics will be added later.
  return null;
}

function calculateTransparency(metrics) {
  // Transparency metrics will be added later.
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

  const overall = weightedAverage(availableCategories);

  return {
    overall:
      typeof overall === 'number'
        ? Number(overall.toFixed(1))
        : null,

    categories: Object.fromEntries(
      Object.entries(categories).map(([category, score]) => [
        category,
        typeof score === 'number'
          ? Number(score.toFixed(1))
          : null,
      ])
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