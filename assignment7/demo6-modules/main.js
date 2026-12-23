const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  port: process.env.DB_PORT || 3306,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 10,
  waitForConnections: true,
  allowPublicKeyRetrieval: true
});

async function getAllModules() {
  try {
    const [rows] = await db.execute('SELECT * FROM modules');
    return rows;
  } catch (error) {
    console.error('Error fetching modules:', error);
    
  }
}

async function getModuleById(moduleId) {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM modules WHERE module_id = ?',
      [moduleId]
    );
    return rows[0] || null;
  } catch (error) {
    console.error('Error fetching module:', error);
    
  }
}

async function getModulesByCourse(courseId) {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM modules WHERE course_id = ?',
      [courseId]
    );
    return rows;
  } catch (error) {
    console.error('Error fetching modules by course:', error);
    
  }
}

async function createModule(courseId, moduleName, description, plannedHours) {
  try {
    const [result] = await db.execute(
      `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
       VALUES (?, ?, ?, ?)`,
      [courseId, moduleName, description, plannedHours]
    );
    return result.insertId;
  } catch (error) {
    console.error('Error creating module:', error);
    
  }
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
  try {
    const [result] = await db.execute(
      `UPDATE modules
       SET module_name = ?,
           description = ?,
           planned_hours = ?
       WHERE module_id = ?`,
      [moduleName, description, plannedHours, moduleId]
    );
    return result.affectedRows;
  } catch (error) {
    console.error('Error updating module:', error);
    
  }
}

async function updateModuleStatus(moduleId, status) {
  try {
    const [result] = await db.execute(
      'UPDATE modules SET status = ? WHERE module_id = ?',
      [status, moduleId]
    );
    return result.affectedRows;
  } catch (error) {
    console.error('Error updating module status:', error);
    
  }
}

async function deleteModule(moduleId) {
  try {
    const [result] = await db.execute(
      'DELETE FROM modules WHERE module_id = ?',
      [moduleId]
    );
    return result.affectedRows;
  } catch (error) {
    console.error('Error deleting module:', error);
    
  }
}

async function main() {
  try {
    //const user = await getAllModules();
    //console.log(user);

    //const module = await getModuleById(1);
    ///console.log(module);

    //const modulesByCourse = await getModulesByCourse(1);
    //console.log(modulesByCourse);   

    //const newModuleId = await createModule(1, 'New Module', 'Description of new module', 10);
   // console.log('New module created with ID:', newModuleId);

   //const updatedRows = await updateModule(1, 'Updated Module Name', 'Updated description', 15);
   // console.log('Number of rows updated:', updatedRows);

  // const updatedStatusRows = await updateModuleStatus(1, 'completed');
   //console.log('Number of rows updated for status:', updatedStatusRows);

   const deletedRows = await deleteModule(1);
   console.log('Number of rows deleted:', deletedRows);     
  } catch (error) {
    console.error('Database error:', error);
  } finally {
     await db.end();

  }
}

main();