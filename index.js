#!/usr/bin/env node
// Employee Management System - Enhanced CLI using inquirer
// Run: npm install && npm start

const inquirer = require('inquirer');

const employees = [
  { name: 'Alice', id: 'E101' },
  { name: 'Bob',   id: 'E102' },
  { name: 'Charlie', id: 'E103' }
];

async function mainMenu() {
  while (true) {
    console.log('\n=== Employee Management System ===\n');
    const { choice } = await inquirer.prompt({
      type: 'list',
      name: 'choice',
      message: 'Choose an action:',
      choices: [
        { name: 'Add Employee', value: 'add' },
        { name: 'List Employees', value: 'list' },
        { name: 'Remove Employee', value: 'remove' },
        { name: 'Exit', value: 'exit' }
      ]
    });

    if (choice === 'add') {
      await addEmployee();
    } else if (choice === 'list') {
      listEmployees();
    } else if (choice === 'remove') {
      await removeEmployee();
    } else if (choice === 'exit') {
      console.log('Goodbye!');
      process.exit(0);
    }
  }
}

async function addEmployee() {
  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'name',
      message: 'Enter employee name:',
      validate: input => input.trim().length > 0 || 'Name cannot be empty'
    },
    {
      type: 'input',
      name: 'id',
      message: 'Enter employee ID:',
      validate: input => {
        if (!input.trim()) return 'ID cannot be empty';
        if (employees.some(e => e.id.toLowerCase() === input.trim().toLowerCase())) {
          return 'An employee with this ID already exists';
        }
        return true;
      }
    }
  ]);

  employees.push({ name: answers.name.trim(), id: answers.id.trim() });
  console.log(`\nEmployee ${answers.name.trim()} (ID: ${answers.id.trim()}) added successfully.`);
}

function listEmployees() {
  console.log('\nEmployee List:');
  if (employees.length === 0) {
    console.log('  No employees found.');
    return;
  }
  employees.forEach((e, idx) => {
    console.log(`  ${idx + 1}. Name: ${e.name}, ID: ${e.id}`);
  });
}

async function removeEmployee() {
  if (employees.length === 0) {
    console.log('\nNo employees to remove.');
    return;
  }

  const { id } = await inquirer.prompt({
    type: 'list',
    name: 'id',
    message: 'Select employee to remove:',
    choices: employees.map(e => ({ name: `${e.name} (ID: ${e.id})`, value: e.id }))
  });

  const idx = employees.findIndex(e => e.id === id);
  if (idx >= 0) {
    const removed = employees.splice(idx, 1)[0];
    console.log(`\nEmployee ${removed.name} (ID: ${removed.id}) removed successfully.`);
  } else {
    console.log('\nEmployee not found.');
  }
}

// Start
mainMenu().catch(err => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
