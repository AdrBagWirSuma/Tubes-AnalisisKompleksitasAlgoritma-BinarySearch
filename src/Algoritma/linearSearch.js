
import { SearchStrategy } from './searchStrategy.js';

export class LinearSearch extends SearchStrategy {

    constructor() {
        super('Linear Search (iteratif)');
    }

    search(records, targetId) {
        let steps = 0;

        for (let i = 0; i < records.length; i++) {
            steps++;

            if (Number(records[i].id) === Number(targetId)) {
                return {
                    index: i,
                    steps: steps
                };
            }
        }

        return {
            index: -1,
            steps: steps
        };
    }
}
