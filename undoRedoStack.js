class UndoRedo {

    constructor() {
        this.undoStack = []
        this.redoStack = []
    }

    print() {
        return this.undoStack.length === 0 && this.redoStack.length === 0? 'No actions yet': {
                undo: this.undoStack,
                redo: this.redoStack
            };
    }

    // Add a new action
    addAction(action) {
        this.undoStack.push(action);
        this.redoStack = []; // Clear redo stack on new action
        console.log(`Action added: ${action}`);
    }

    // Undo last action
    undo() {
        if (this.undoStack.length === 0) {
            console.log('Nothing to undo');
        } else {
            const removed = this.undoStack.pop();
            this.redoStack.push(removed);
            console.log(`Undo: ${removed}`);
        }
    }

    // Redo last undone action
    redo() {
        if (this.redoStack.length === 0) {
            console.log('Nothing to redo');
        } else {
            const restored = this.redoStack.pop();
            this.undoStack.push(restored);
            console.log(`Redo: ${restored}`);
        }
    }

    // Check what is currently on top of undo stack
    topUndo() {
        if (this.undoStack.length === 0) {
            return 'Undo stack is empty';
        } else {
            return this.undoStack.length === 1
                ? `Only one action: ${this.undoStack[0]}`
                : `${this.undoStack[this.undoStack.length - 1]} is the latest action`;
        }
    }

    // Check what is currently on top of redo stack
    topRedo() {
        if (this.redoStack.length === 0) {
            return 'Redo stack is empty';
        } else {
            return this.redoStack.length === 1
                ? `Only one action to redo: ${this.redoStack[0]}`
                : `${this.redoStack[this.redoStack.length - 1]} is next to redo`;
        }
    }

    isUndoEmpty() {
        return this.undoStack.length < 1 ? true : false;
    }

    isRedoEmpty() {
        return this.redoStack.length < 1 ? true : false;
    }
}


// SIMULATION
const editor = new UndoRedo();

editor.addAction('Typed: Hello');
editor.addAction('Typed: World');
editor.addAction('Bolded Text');

console.log(editor.print());
console.log(editor.topUndo());
console.log(editor.topRedo());

editor.undo();
editor.undo();

console.log(editor.print());
console.log(editor.topUndo());
console.log(editor.topRedo());

editor.redo();
console.log(editor.print());

editor.addAction('Inserted Image');
console.log(editor.print());
