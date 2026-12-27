// import axios from "axios";

// const url = "https://jsonplaceholder.typicode.com/todos/1";
// axios.get(url).then((response) => {
//   const todo = response.data;
//   const id = todo.id as number;
//   const title = todo.title as string;
//   const completed = todo.completed as boolean;

//   logTodo(id, title, completed);
// });
// const logTodo = (id: number, title: string, completed: boolean) => {
//   console.log(`
//     the todo ID:${id}
//     has a title of: ${title}
//     is it finished: ${completed}
//     `);
// };
// const today = new Date();
// const month = today.getMonth();

// const person = {
//   age: 20,
// };
// person.age;

// class color {}
// const mycolor = new color();
// let apple: number;

interface Vehicle {
  name: string;
  years: number;
  broken: boolean;
}
const oldCar = {
  name: "samand",
  years: 2000,
  broken: true,
};
const printVehicle = (Vehicle: Vehicle) => {
  console.log(`name: ${Vehicle.name}`);
  console.log(`years: ${Vehicle.years}`);
  console.log(`name: ${Vehicle.name}`);
};
printVehicle(oldCar);
