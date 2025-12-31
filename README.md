# 1 Task Scheduler (Queue-Based)
This project simulates how tasks are handled using a **FIFO queue**.  
Tasks are added to the end of the queue (`enqueue`) and processed from the front (`dequeue`).  
The class also provides helper functions to view the next task (`front`), the last task (`end`), check if the queue is empty, and print the current task list.

Core Idea:  
First task added : first task processed. (FIFO)



# 2 Undo–Redo System (Stack-Based)
This project implements an Undo–Redo system using two stacks. Every new action is stored in the undo stack, while undone actions are moved into the redo stack. This mimics how text editors and drawing apps manage editing history.

**Core Logic**
`addAction()` : pushes a new action into the undo stack and clears the redo stack.
`undo()` : pops from undo stack and pushes into redo stack.
`redo()` : pops from redo stack and pushes back into undo stack.
`print()` : displays both stacks.
`topUndo() / topRedo()` : shows the most recent actions.

**Concept**
This project demonstrates how stacks are used to manage reversible operations in real applications.
Undo = reverse the last action
Redo = restore the last undone action



# 3 Unique Visitor Tracker (Set-Based)
This project implements a unique visitor tracker using a `Set`. Every new visitor ID is stored in the set, ensuring duplicates are automatically ignored. This mimics how websites track unique visitors using identifiers like email or IP address.

**Core Logic**
`addVisitor(id)` : adds a new visitor ID to the set.
`count()` : returns the total number of unique visitors.
`allVisitors()` : returns a list of all unique visitor IDs.

**Concept**
This project demonstrates how sets can be used to manage collections of unique items in real applications.
Adding a visitor = store the ID if it’s new
Counting visitors = get the total unique entries



# 4 Contacts App / Manager (Map-Based)
This project implements a Contacts Manager using a Map data structure. Each contact is stored as a key–value pair, where the key represents the contact name and the value represents the phone number. The system demonstrates how maps are used to efficiently store, search, update, and delete records.

**Core Logic**
`set(key, value)`: inserts a new contact or updates an existing contact.
`get(key)` : searches for a contact using the key (name).
`delete(key)` : removes a contact from the map.
`all()` : traverses and displays all stored contacts.
size() : returns the total number of contacts.

**Concept**
This project demonstrates the practical application of the Map data structure in managing key–value data.
a. Adding a contact = inserting a key–value pair
b. Searching a contact = retrieving a value using a key
c. Updating a contact = overwriting the value of an existing key
d. Deleting a contact = removing the key–value pair
