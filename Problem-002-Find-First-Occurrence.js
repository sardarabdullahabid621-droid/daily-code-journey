let numbers = [4, 7, 2, 7, 9];

const findFirstOccurrence = (arr) => {

    let target = 7;

    let currentIndex;


    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {

            currentIndex = i;

            return currentIndex;
        }

    }

    return -1;


}

console.log(findFirstOccurrence(numbers));
