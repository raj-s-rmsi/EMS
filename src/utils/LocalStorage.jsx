
const employees = [
  {
    id: 1,
    email: "a@b.com",
    password: "123",
    firstName: "Aarav",  
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare report",
        taskDescription: "Compile the monthly sales report",
        taskDate: "2025-08-20",
        category: "Reporting"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Team meeting",
        taskDescription: "Attend the weekly team sync",
        taskDate: "2025-08-18",
        category: "Meeting"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Data import",
        taskDescription: "Import customer data into the system",
        taskDate: "2025-08-17",
        category: "Data Entry"
      }
    ]
  },
  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    firstName: "Priya",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design graphic",
        taskDescription: "Create newsletter graphic",
        taskDate: "2025-08-20",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Update website",
        taskDescription: "Fix broken links on website",
        taskDate: "2025-08-19",
        category: "Web"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Client call",
        taskDescription: "Call with the client regarding feedback",
        taskDate: "2025-08-18",
        category: "Communication"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Archive files",
        taskDescription: "Archive old project files",
        taskDate: "2025-08-17",
        category: "Administration"
      }
    ]
  },
  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    firstName: "Rahul",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Draft proposal",
        taskDescription: "Write draft for new proposal",
        taskDate: "2025-08-19",
        category: "Writing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Proofread document",
        taskDescription: "Proofread project documentation",
        taskDate: "2025-08-18",
        category: "Review"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Upload files",
        taskDescription: "Upload files to server",
        taskDate: "2025-08-17",
        category: "Upload"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Outline agenda",
        taskDescription: "Prepare agenda for strategy meeting",
        taskDate: "2025-08-20",
        category: "Planning"
      }
    ]
  },
  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    firstName: "Sneha",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Set up server",
        taskDescription: "Initialize new test server",
        taskDate: "2025-08-20",
        category: "IT"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Patch update",
        taskDescription: "Apply security patch",
        taskDate: "2025-08-19",
        category: "Maintenance"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Debug script",
        taskDescription: "Fix bug in automation script",
        taskDate: "2025-08-18",
        category: "Development"
      }
    ]
  },
  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    firstName: "Anjali",
    taskCounts: {
      active: 1,
      newTask: 0,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Organize files",
        taskDescription: "Arrange project files by date",
        taskDate: "2025-08-20",
        category: "Filing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Send invoices",
        taskDescription: "Email invoices to clients",
        taskDate: "2025-08-19",
        category: "Accounting"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Backup data",
        taskDescription: "Perform database backup",
        taskDate: "2025-08-18",
        category: "Backup"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Server test",
        taskDescription: "Test server response times",
        taskDate: "2025-08-17",
        category: "Testing"
      }
    ]
  }
];

const admin = [
  {
    id: 101,
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocalStorage =() =>{

    localStorage.setItem('employees', JSON.stringify(employees))
     localStorage.setItem('admin', JSON.stringify(admin))
}
export const getLocalStorage =() =>{
  const employees =  JSON.parse(localStorage.getItem('employees'))
   const admin =  JSON.parse(localStorage.getItem('admin'))
   return {employees,admin}
   

  
}