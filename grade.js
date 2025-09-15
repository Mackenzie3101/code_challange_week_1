function gradeGenerator(){
    const marks = parseInt(prompt("Enter students marks (0-100):"));

    if (isNaN(marks) || marks < 0 || marks > 100){
        console.log("inavalid entry");
        return;
    }
    if (marks > 79){
        console.log("Grade: A");
    }
    else if (marks >= 60){
        console.log("Grade: B");
    }
    else if (marks >= 49){
        console.log("Grade: C");
    }
    else{
        console.log("Grade: E");
    }
}
gradeGenerator();
