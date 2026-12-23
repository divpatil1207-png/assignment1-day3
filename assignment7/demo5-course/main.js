const mysql = require('mysql2/promise');
const dotenv=require('dotenv');
dotenv.config();

const db=mysql.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    port:process.env.DB_PORT || 3306,
    connectionLimit:10,
    waitForConnections:true,    
});


async function getAllCourses() {
  try {
    const [rows] = await db.execute('SELECT * FROM courses');
    return rows;
  } catch (error) {
    console.error('Error fetching courses:', error);
    
  }
}

async function getCourseById(courseId) {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM courses WHERE course_id = ?',
      [courseId]
    );
    return rows[0] || null;
  } catch (error) {
    console.error('Error fetching course:', error);
    
  }
}

async function createCourse(
  courseName,
  description,
  startDate,
  endDate,
  totalPlannedHours
) {
  try {
    const [result] = await db.execute(
      `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours)
       VALUES (?, ?, ?, ?, ?)`,
      [courseName, description, startDate, endDate, totalPlannedHours]
    );
    return result.insertId;
  } catch (error) {
    console.error('Error creating course:', error);
    
  }
}

async function updateCourse(
  courseId,
  courseName,
  description,
  startDate,
  endDate,
  totalPlannedHours
) {
  try {
    const [result] = await db.execute(
      `UPDATE courses
       SET course_name = ?,
           description = ?,
           start_date = ?,
           end_date = ?,
           total_planned_hours = ?
       WHERE course_id = ?`,
      [
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours,
        courseId
      ]
    );
    return result.affectedRows;
  } catch (error) {
    console.error('Error updating course:', error);
    
  }
}

async function updateCourseStatus(courseId, status) {
  try {
    const [result] = await db.execute(
      'UPDATE courses SET status = ? WHERE course_id = ?',
      [status, courseId]
    );
    return result.affectedRows;
  } catch (error) {
    console.error('Error updating course status:', error);
    
  }
}

async function deleteCourse(courseId) {
  try {
    const [result] = await db.execute(
      'DELETE FROM courses WHERE course_id = ?',
      [courseId]
    );
    return result.affectedRows;
  } catch (error) {
    console.error('Error deleting course:', error);
   
  }
}

async function getcoursesbytatus(status) {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM courses WHERE status = ?',
      [status]
    );
    return rows;
  } catch (error) {
    console.error('Error fetching courses by status:', error);
  }
}

async function main() {
  try {
    ///const courses = await getAllCourses();
   // console.log(courses);
   /*const courseId = await createCourse(
      'JavaScript Basics',
      'Learn the fundamentals of JavaScript.',
      '2024-07-01',
      '2024-07-31',
      40
    );
    console.log('New course created with ID:', courseId);
    */
   //const updatedRows = await updateCourseStatus(1, 'Completed');
    //console.log('Number of rows updated:', updatedRows);

    //const deletedRows = await deleteCourse(1);
    //console.log('Number of rows deleted:', deletedRows);

   // const course = await getCourseById(2);
    //console.log(course);  
    
    /*const updatedRows = await updateCourse(
      2,
      'Advanced JavaScript',
      'Deep dive into JavaScript concepts.',
      '2024-08-01',
      '2024-08-31',
      60
    );
    console.log('Number of rows updated:', updatedRows);
    */
   const coursesByStatus = await getcoursesbytatus('Completed');    
   console.log('Courses with status "Completed":', coursesByStatus);
    
  } catch (error) {
    console.error('Database error:', error);
  } finally {
    try {
      await db.end();
    } catch (error) {
      console.error('Error closing database pool:', error);
    }
  }
}

main();

