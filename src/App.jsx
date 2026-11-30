import { useEffect, useState } from "react";
import Counter from "./counter";
import Course from "./Course";
import Navbar from "./Navbar";
import "./App.css";
import Form from "./Form";
// import python from "./assets/python.webp";
// import java from "./assets/java.webp";
// import html from "./assets/html.webp";

function App() {
    // const [courses, setCourse] = useState([
        // {
            // id: 1,
            // name: "Python",
            // description: "Learn Python from scratch",
            // price: 59,
            // image: python
        // },
        // {
            // id: 2,
            // name: "Java",
            // description: "Learn Java full course",
            // price: 199,
            // image: java
        // },
        // {
            // id: 3,
            // name: "HTML",
            // description: "HTML full course start learning",
            // price: 99,
            // image: html
        // }
    // ]);
    //with dependency[temp] and with empty dependency[] 
    // const [temp,setTemp]=useState(true);
    // useEffect(()=>{
    // console.log("UseEffect Executed");
    // console.log("Temp value:",temp);
    // },[]) 
    //without dependency[]

    const [courses, setCourse] = useState([]);

    const [temp, setTemp] = useState(true);
    useEffect(() => {
        console.log("UseEffect Executed");
        console.log("Temp value:", temp);
    }, [])
    
    useEffect(() => {

    fetch("http://localhost:3000/courses")
        .then((response) => response.json())
        .then((data) => {
            setCourse(data);
            console.log("Courses received:", data);
        })
        .catch((error) => {
            console.log("Error fetching courses:", error);
        });

}, []);














    //without dependency remove [temp] of bracket and observe output

    // const [temp,setTemp]=useState(true);
    // useEffect(() => {
    // console.log("UseEffect Executed");
    // console.log("Temp value:", temp);
    // })
    // Descending order
    const sortedCourses = [...courses].sort((a, b) => {
        return b.price - a.price;
    });
    // 
    // function buyNow(courseName){
    // alert(`You selected ${courseName} Course!`);
    // }
    // 
    // function buyNow(discount,e){    
    // console.log(props.name,"Purchased with",discount,"% offer")
    // setPurchased(true);            
    // 
    // }                                               
    function deleteCourse(id) {
        const newCourse = courses.filter((course) => {
            return course.id !== id
        });
        setCourse(newCourse)
    };
    return (
        <>
            {/* Display Navbar */}
            {/* <Navbar /> */}

            {/* Display Form */}
            {/* Instead of <Form></Form> we can also use <Form/>  */}

            <Form/>

            <div className="container">
                {/* Display Counter */}
                {/* <Counter /> */}
                {/* <h1>Temp:{temp.toString()}</h1> */}
                {/* <button onClick={() => setTemp(!temp)}>{temp ? "Change to false" : "Change to true"}</button> */}
                {/* <h1>Courses Sorted by Price</h1> */}
                <div className="course-list">
                    {sortedCourses.map((course) => (
                        <Course
                            key={course.id}
                            id={course.id}
                            name={course.name}
                            price={course.price}
                            description={course.description}
                            image={course.image}
                            show={true}
                            delete={deleteCourse}
                        // buy={buyNow}
                        />
                    ))}
                </div>
            </div>
        </>
    );
}
export default App;
