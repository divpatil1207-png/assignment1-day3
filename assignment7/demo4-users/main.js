const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  port: Number(process.env.DB_PORT) || 3306,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 10,
  waitForConnections: true
});

async function getAllUsers() {
  const [rows] = await db.execute('SELECT * FROM users');
  return rows;
}

async function getUserById(userId) {
  const [rows] = await db.execute(
    'SELECT * FROM users WHERE user_id = ?',
    [userId]
  );
  return rows[0] || null;
}

async function getUserByEmail(email) {
  const [rows] = await db.execute(
    'SELECT * FROM users WHERE email = ?',
    [email]
  );
  return rows[0] || null;
}

async function createUser(name, email, password, phone, designation, role) {
  const [result] = await db.execute(
    `INSERT INTO users
      (name, email, password, phone, designation, role)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, email, password, phone, designation, role]
  );
  return result.insertId;
}

async function updateUser(userId, name, phone, designation) {
  const [result] = await db.execute(
    `UPDATE users
     SET name = ?, phone = ?, designation = ?
     WHERE user_id = ?`,
    [name, phone, designation, userId]
  );
  return result.affectedRows;
}

async function updateUserStatus(userId, status) {
  const [result] = await db.execute(
    'UPDATE users SET status = ? WHERE user_id = ?',
    [status, userId]
  );
  return result.affectedRows;
}

async function deleteUser(userId) {
  const [result] = await db.execute(
    'DELETE FROM users WHERE user_id = ?',
    [userId]
  );
  return result.affectedRows;
}

async function main() {
  try {
    ///const users = await getAllUsers();
            ///console.log(users); 
           // const user = await getUserById(1);
            ///console.log(user);
            //const user = await getusersbyemail('admin@example.com');    
           // console.log(user);
    /*const userId = await createUser(
      'John Doe',
      'john.doe@example.com',
      'password123',
      '123-456-7890',
      'Software Engineer',
      'staff'
    );

    console.log('Created user with ID:', userId);*/

   // const user = await updateUser(1, 'Jane Doe', '987-654-3210', 'Senior Developer');
    //console.log('Updated user:', user);

  const status = await updateUserStatus(1, 'inactive');
    console.log('Updated user status:', status);

 // const deleted = await deleteUser();
   // console.log('Deleted user:', deleted);

  } catch (error) {
    console.error('Database error:', error);
  } finally {
    await db.end();
  }
}

main();