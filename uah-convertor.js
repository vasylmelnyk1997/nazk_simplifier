const RATES_ARCHIVE = {
  2014: {
    USD: { nbu: 15.768556, commercial: { buy: 15.60,  sell: 16.00  } },
    EUR: { nbu: 19.232908, commercial: { buy: 19.00,  sell: 19.60  } },
    GBP: { nbu: 24.525514, commercial: { buy: 24.30,  sell: 24.90  } },
    TRY: { nbu: 6.792960,  commercial: { buy: 6.73,   sell: 6.86   } },
  },
  2015: {
    USD: { nbu: 24.000667, commercial: { buy: 23.80,  sell: 24.30  } },
    EUR: { nbu: 26.223129, commercial: { buy: 26.00,  sell: 26.70  } },
    GBP: { nbu: 35.533176, commercial: { buy: 35.20,  sell: 36.00  } },
    TRY: { nbu: 8.236683,  commercial: { buy: 8.15,   sell: 8.32   } },
  },
  2016: {
    USD: { nbu: 27.190858, commercial: { buy: 27.00,  sell: 27.50  } },
    EUR: { nbu: 28.422604, commercial: { buy: 28.10,  sell: 28.90  } },
    GBP: { nbu: 33.320755, commercial: { buy: 33.00,  sell: 33.70  } },
    TRY: { nbu: 7.697179,  commercial: { buy: 7.62,   sell: 7.77   } },
  },
  2017: {
    USD: { nbu: 28.067223, commercial: { buy: 27.85,  sell: 28.35  } },
    EUR: { nbu: 33.495424, commercial: { buy: 33.20,  sell: 34.00  } },
    GBP: { nbu: 37.733670, commercial: { buy: 37.40,  sell: 38.20  } },
    TRY: { nbu: 7.368271,  commercial: { buy: 7.30,   sell: 7.44   } },
  },
  2018: {
    USD: { nbu: 27.688264, commercial: { buy: 27.50,  sell: 28.00  } },
    EUR: { nbu: 31.714138, commercial: { buy: 31.40,  sell: 32.10  } },
    GBP: { nbu: 35.131366, commercial: { buy: 34.80,  sell: 35.60  } },
    TRY: { nbu: 5.250685,  commercial: { buy: 5.20,   sell: 5.30   } },
  },
  2019: {
    USD: { nbu: 23.6862, commercial: { buy: 23.50,  sell: 23.95  } },
    EUR: { nbu: 26.4220, commercial: { buy: 26.10,  sell: 26.80  } },
    GBP: { nbu: 31.0206, commercial: { buy: 30.70,  sell: 31.40  } },
    TRY: { nbu: 3.9757,  commercial: { buy: 3.94,   sell: 4.02   } },
  },
  2020: {
    USD: { nbu: 28.2746, commercial: { buy: 28.05,  sell: 28.55  } },
    EUR: { nbu: 34.7396, commercial: { buy: 34.30,  sell: 35.10  } },
    GBP: { nbu: 38.4393, commercial: { buy: 38.00,  sell: 38.90  } },
    TRY: { nbu: 3.8448,  commercial: { buy: 3.81,   sell: 3.88   } },
  },
  2021: {
    USD: { nbu: 27.2782, commercial: { buy: 27.00,  sell: 27.60  } },
    EUR: { nbu: 30.9226, commercial: { buy: 30.60,  sell: 31.30  } },
    GBP: { nbu: 36.8392, commercial: { buy: 36.50,  sell: 37.30  } },
    TRY: { nbu: 2.0831,  commercial: { buy: 2.06,   sell: 2.10   } },
  },
  2022: {
    USD: { nbu: 36.5686, commercial: { buy: 36.20,  sell: 37.10  } },
    EUR: { nbu: 38.9510, commercial: { buy: 38.60,  sell: 39.60  } },
    GBP: { nbu: 44.0048, commercial: { buy: 43.50,  sell: 44.60  } },
    TRY: { nbu: 1.9534,  commercial: { buy: 1.93,   sell: 1.97   } },
  },
  2023: {
    USD: { nbu: 37.9824, commercial: { buy: 37.70,  sell: 38.40  } },
    EUR: { nbu: 42.2079, commercial: { buy: 41.80,  sell: 42.90  } },
    GBP: { nbu: 48.4883, commercial: { buy: 48.00,  sell: 49.10  } },
    TRY: { nbu: 1.2894,  commercial: { buy: 1.28,   sell: 1.30   } },
  },
  2024: {
    USD: { nbu: 42.0390, commercial: { buy: 42.00,  sell: 42.60  } },
    EUR: { nbu: 43.9266, commercial: { buy: 43.60,  sell: 44.40  } },
    GBP: { nbu: 52.9460, commercial: { buy: 52.40,  sell: 53.60  } },
    TRY: { nbu: 1.1909,  commercial: { buy: 1.18,   sell: 1.20   } },
  },
  2025: {
    USD: { nbu: 42.3878, commercial: { buy: 42.10,  sell: 42.90  } },
    EUR: { nbu: 49.8565, commercial: { buy: 49.30,  sell: 50.40  } },
    GBP: { nbu: 57.2108, commercial: { buy: 56.60,  sell: 57.90  } },
    TRY: { nbu: 0.9870,  commercial: { buy: 0.98,   sell: 1.00   } },
  },
  2026: {
    USD: { nbu: null,    commercial: { buy: null,   sell: null   } },
    EUR: { nbu: null,    commercial: { buy: null,   sell: null   } },
    GBP: { nbu: null,    commercial: { buy: null,   sell: null   } },
    TRY: { nbu: null,    commercial: { buy: null,   sell: null   } },
  },
};

function convertCurrency(amount, from, to, year, rateType = "nbu") {
  const fromUpper = from.toUpperCase();
  const toUpper   = to.toUpperCase();
 
  if (fromUpper === toUpper) return amount;
 
  // ── Архівний режим (синхронний) ──────────────────────────────────────────
  if (!year) throw new Error('Вкажіть рік (options.year) або увімкніть useLiveApi: true');
  if (!RATES_ARCHIVE[year]) {
    throw new Error(`Архівні дані за ${year} рік відсутні. Доступні роки: ${Object.keys(RATES_ARCHIVE).join(", ")}`);
  }
 
  /**
   * Повертає курс НБУ або комерційний курс для заданої валюти та року.
   */
  function getRate(currency) {
    const entry = RATES_ARCHIVE[year][currency];
    if (!entry) throw new Error(`Валюта ${currency} не підтримується`);
    if (rateType === "nbu") {
      if (entry.nbu === null) throw new Error(`Архівний курс НБУ за ${year} ще не встановлено`);
      return entry.nbu;
    }
    if (rateType === "commercial_buy")  return entry.commercial.buy;
    if (rateType === "commercial_sell") return entry.commercial.sell;
    throw new Error(`Невідомий тип курсу: "${rateType}". Використовуйте "nbu", "commercial_buy" або "commercial_sell"`);
  }
 
  // UAH → іноземна
  if (fromUpper === "UAH") {
    return amount / getRate(toUpper);
  }
  // іноземна → UAH
  if (toUpper === "UAH") {
    return amount * getRate(fromUpper);
  }
  // іноземна → іноземна (через UAH)
  return (amount * getRate(fromUpper)) / getRate(toUpper);
}
 