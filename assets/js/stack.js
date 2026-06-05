/**
 * Stack Engine v4.0
 */

const StackEngine = () => {
    const stackDisplay = document.getElementById('stack-display');
    const elementValueInput = document.getElementById('element-value');
    const statusText = document.getElementById('status-text');
    const codeSnippet = document.getElementById('code-snippet');
    const activeOp = document.getElementById('active-op');
    const stackTopStat = document.getElementById('stack-top');
    const stackSizeStat = document.getElementById('stack-size');
    const langSelect = document.getElementById('lang-select');

    // Document Elements
    const docTitle = document.querySelector('.doc-card h2');
    const docComplexity = document.querySelector('.complexity-chip');
    const docPros = document.querySelector('.pc-chip.pro .pc-list');
    const docCons = document.querySelector('.pc-chip.con .pc-list');

    let stack = [];
    let isExecuting = false;

    const STACK_CODE = {
        push: {
            cpp: `void push(int data) {\n    Node* newNode = new Node(data);\n    newNode->next = top;\n    top = newNode;\n    size++;\n}`,
            python: `def push(self, data):\n    self.stack.append(data)`,
            java: `public void push(int data) {\n    stack.add(data);\n}`
        },
        pop: {
            cpp: `void pop() {\n    if (top == NULL) return;\n    Node* temp = top;\n    top = top->next;\n    delete temp;\n    size--;\n}`,
            python: `def pop(self):\n    if not self.is_empty():\n        return self.stack.pop()`,
            java: `public int pop() {\n    if (isEmpty()) return -1;\n    return stack.remove(stack.size() - 1);\n}`
        },
        peek: {
            cpp: `int peek() {\n    if (top == NULL) return -1;\n    return top->data;\n}`,
            python: `def peek(self):\n    return self.stack[-1] if self.stack else None`,
            java: `public int peek() {\n    return stack.get(stack.size() - 1);\n}`
        }
    };

    const updateDoc = () => {
        docTitle.textContent = "Stack (LIFO)";
        docComplexity.textContent = "Time Complexity: O(1) for Push/Pop/Peek";
        docPros.innerHTML = `<li>Fast constant time access</li><li>Simple state management</li><li>Essential for DFS and Backtracking</li>`;
        docCons.innerHTML = `<li>No arbitrary access</li><li>Risk of Stack Overflow</li><li>Fixed size in static implementations</li>`;
        
        // Dynamic Examples & Apps
        const examplesBox = document.querySelector('.info-box');
        const appsBox = document.querySelector('.doc-card:last-child');
        
        if (examplesBox) {
            examplesBox.innerHTML = `<p style="color: var(--accent-blue); font-weight: 700; margin-bottom: 10px;">Step-by-Step Example</p><p style="font-size: 0.85rem; color: var(--text-secondary);">Push 10, then Push 20. Stack is [10, 20] (Top: 20). Pop returns 20, Stack becomes [10].</p>`;
        }
        if (appsBox) {
            appsBox.innerHTML = `<div class="doc-section-title">Applications</div><div class="info-item">Undo/Redo logic in text editors</div><div class="info-item">Function call management (JVM)</div><div class="info-item">Expression parsing (Parenthesis matching)</div>`;
        }
    };

    const updateStats = () => {
        stackTopStat.textContent = stack.length > 0 ? stack[stack.length - 1] : '-1';
        stackSizeStat.textContent = stack.length;
    };

    const showCode = (op) => {
        if (!langSelect) return;
        const lang = langSelect.value;
        const opMap = {
            'push': 'push',
            'pop': 'pop',
            'peek': 'peek'
        };
        const cleanOpRaw = op.toLowerCase().split(' ')[0];
        const cleanOp = opMap[cleanOpRaw] || cleanOpRaw;
        
        if (STACK_CODE[cleanOp]) {
            if (codeSnippet) codeSnippet.textContent = STACK_CODE[cleanOp][lang] || "// Snippet not found";
            if (activeOp) activeOp.textContent = `MODE: ${op.toUpperCase()} (${lang.toUpperCase()})`;
        }
    };

    const push = async () => {
        if (isExecuting) return;
        const val = parseInt(elementValueInput.value);
        if (isNaN(val)) return alert("Enter a valid value.");
        
        isExecuting = true;
        try {
            showCode('push');
            statusText.textContent = `Pushing ${val} to stack...`;
            
            stack.push(val);
            const el = document.createElement('div');
            el.className = 'stack-element';
            el.id = `stack-el-${stack.length - 1}`;
            el.textContent = val;
            stackDisplay.appendChild(el);
            
            updateStats();
            await new Promise(r => setTimeout(r, 500));
            statusText.textContent = `Pushed ${val}.`;
        } finally {
            isExecuting = false;
        }
    };

    const pop = async () => {
        if (isExecuting || stack.length === 0) return;
        
        isExecuting = true;
        try {
            showCode('pop');
            const lastIdx = stack.length - 1;
            const val = stack[lastIdx];
            statusText.textContent = `Popping ${val} from stack...`;
            
            const el = document.getElementById(`stack-el-${lastIdx}`);
            if (el) {
                el.classList.add('pop');
                await new Promise(r => setTimeout(r, 500));
                el.remove();
            }
            
            stack.pop();
            updateStats();
            statusText.textContent = `Popped ${val}.`;
        } finally {
            isExecuting = false;
        }
    };

    const peek = () => {
        if (stack.length === 0) return alert("Stack is empty.");
        showCode('peek');
        const lastIdx = stack.length - 1;
        const el = document.getElementById(`stack-el-${lastIdx}`);
        if (el) {
            el.style.boxShadow = "0 0 30px var(--neon-blue)";
            statusText.textContent = `Peek: Top element is ${stack[lastIdx]}`;
            
            setTimeout(() => {
                el.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
            }, 1000);
        }
    };

    document.getElementById('push-btn').onclick = push;
    document.getElementById('pop-btn').onclick = pop;
    document.getElementById('peek-btn').onclick = peek;
    document.getElementById('clear-stack').onclick = () => {
        stack = [];
        stackDisplay.innerHTML = '';
        updateStats();
        statusText.textContent = "Stack cleared.";
    };
    
    if (langSelect) {
        langSelect.onchange = () => {
            const currentOp = activeOp.textContent.split(': ')[1]?.toLowerCase();
            if (currentOp) showCode(currentOp);
        };
    }

    updateDoc();
};

document.addEventListener('DOMContentLoaded', StackEngine);
