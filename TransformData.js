const users = [
    { id: 1, name: 'Alice', score: 40 },
    { id: 2, name: 'Bob', score: 80 },
    { id: 3, name: 'Charlie', score: 60 }
];

function transformData(data) {

    data =data.filter(item => item.score >= 60);

    return data.map(item => ({ name: item.name, score: item.score }));
}

const transformedData = transformData(users);
console.log(transformedData);