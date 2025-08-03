import { useState, useEffect } from "react";
import Course from "./Course.jsx";

function CourseList() {
    const [coursesList, setcourselist] = useState([]);

    useEffect(()=>{
        fetch('http://localhost:3000/Courses')
        .then(response=>response.json())
        .then(data=>setcourselist(data))
        .catch(error=>console.error(error.message));
    },[])

    function deleteCourse(id) {
        const updatedCourses = coursesList.filter(course => course.id !== id);
        setcourselist(updatedCourses);
    }

    const courseElement = coursesList.map(course => (
        <Course
            key={course.id}
            id={course.id}
            title={course.title}
            img={course.img}
            desc={course.desc}
            deleteCourse={deleteCourse}
        />
    ));

    return <>{courseElement}</>;
}



export default CourseList;
