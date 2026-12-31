export function linearSearch(data, targetId) {
    let comparisons = 0;

    for (let i = 0; i < data.length; i++) {
        comparisons++;

        if (Number(data[i].id) === Number(targetId)) {
            return {
                found: true,
                index: i,
                data: data[i],
                comparisons: comparisons
            };
        }
    }

    return {
        found: false,
        index: -1,
        data: null,
        comparisons: comparisons
    };
}