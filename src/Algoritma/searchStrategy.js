export class SearchStrategy {
  constructor(name) {
    if (new.target === SearchStrategy) {
      throw new Error('SearchStrategy tidak bisa diinstansiasi langsung. Gunakan subclass.');
    }
    this.name = name;
  }

  search(records, targetId) {
    throw new Error('Method search(records, targetId) wajib diimplementasikan oleh subclass.');
  }
}

export class SearchContext {
  constructor(strategy = null) {
    this.strategy = null;
    if (strategy !== null) {
      this.setStrategy(strategy);
    }
  }

  setStrategy(strategy) {
    if (!(strategy instanceof SearchStrategy)) {
      throw new Error('Strategi harus merupakan turunan dari SearchStrategy.');
    }
    this.strategy = strategy;
  }

  getStrategyName() {
    if (this.strategy === null) {
      throw new Error('Strategi pencarian belum dipilih.');
    }
    return this.strategy.name;
  }

  execute(records, targetId) {
    if (this.strategy === null) {
      throw new Error('Strategi pencarian belum dipilih.');
    }
    return this.strategy.search(records, targetId);
  }
}
