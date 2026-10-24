const distances = [45, 120, 28, 340, 15, 210, 80];

function findMaxDistance(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

function filterLongRoutes(arr) {
    const result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 100) {
            result.push(arr[i]);
        }
    }
    return result;
}

function calculateTotalDistance(arr) {
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
        total += arr[i];
    }
    return total;
}

function countShortRoutes(arr) {
    let count = 0;
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] <= 30) {
            count++;
            sum += arr[i];
        }
    }
    return { count: count, sum: sum };
}

const userName = prompt("Как вас зовут?");
alert("Привет, " + userName + "!");

const maxDistance = findMaxDistance(distances);
const longRoutes = filterLongRoutes(distances);
const totalDistance = calculateTotalDistance(distances);
const shortInfo = countShortRoutes(distances);
const longSum = calculateTotalDistance(longRoutes);

alert("Ваш маршрут длиной " + totalDistance + " км, из них " + longSum + " км – длинные перегоны.");

console.log("Самый длинный перегон: " + maxDistance + " км");
console.log("Длинные перегоны (> 100 км): " + longRoutes.join(", "));
console.log("Короткие перегоны (≤ 30 км): " + shortInfo.count + " шт., суммарно " + shortInfo.sum + " км");

if (totalDistance > 500) {
    console.log("Рекомендуется разбить маршрут на 2–3 дня.");
}