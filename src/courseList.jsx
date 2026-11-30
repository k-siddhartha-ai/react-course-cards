import { useState,useEffect } from "react"
import Course from "./Course"

function app() {
    const courses = [course,setCourses]=useState([
        {
            id: 1,
            name: "python",
            description: "Learn python from scratch",
            price: 99
        },
        {
            id: 2,
            name: "java",
            description: "Learn java full course",
            price: 299
        },
        {
            id: 3,
            name: "html",
            description: "Learn HTML complete course from scratch",
            price: 599
        }
    ]);

    //delete function
    function handleDelete(id){
        const newCourse=courses.filter((course)=>{
            return course.id!==id;
        })

        setCourses(newCourse);
    }

    //setTimeout

    useEffect(()=>{

        const timer=setTimeout(()=>{
            console.log("Hello world!");
        },5000) // above message will be printed after 5 seconds
    
    
    return()=>clearTimeout(timer);

    },[]);//without dependency array
    
    //sort images with price in ascending order
    const sortedCourse = [courses].sort((x, y) => {
        return x.price - y.price;
    });

    const filteredCourses = courses.filter((course) => {
        return course.price < 500;

    });
    return (
        <div>
            <h1>My courses</h1>
            {filteredCourses.map((course) => (
                <Course key={course.id} name={course.name} price={course.price} id={course.id} description={course.description} show={true} delete={handleDelete}/>
            ))};
        </div>
    )

}
export default app;