/**
 * Deque Engine v5.0 - Extraordinary
 * Double-Ended Queue with cinematic animations and multi-lang snippets.
 */

const DequeEngine = () => {
    const dequeDisplay = document.getElementById('deque-display');
    const valInput = document.getElementById('element-value');
    const statusText = document.getElementById('status-text');
    const codeSnippet = document.getElementById('code-snippet');
    const activeOp = document.getElementById('active-op');
    const sizeStat = document.getElementById('dq-size');
    const langSelect = document.getElementById('lang-select');
    const speedControl = document.getElementById('speed-control');

    let deque = [];
    let isExecuting = false;

    const DEQUE_CODE = {
        addfront: {
            cpp: `void insertFront(int data) {\n    Node* newNode = new Node(data);\n    if (front == NULL) {\n        front = rear = newNode;\n        return;\n    }\n    newNode->next = front;\n    front->prev = newNode;\n    front = newNode;\n}`,
            python: `def add_front(self, data):\n    self.deque.insert(0, data)`,
            java: `public void addFirst(int data) {\n    deque.addFirst(data);\n}`
        },
        addrear: {
            cpp: `void insertRear(int data) {\n    Node* newNode = new Node(data);\n    if (rear == NULL) {\n        front = rear = newNode;\n        return;\n    }\n    rear->next = newNode;\n    newNode->prev = rear;\n    rear = newNode;\n}`,
            python: `def add_rear(self, data):\n    self.deque.append(data)`,
            java: `public void addLast(int data) {\n    deque.addLast(data);\n}`
        },
        remfront: {
            cpp: `void deleteFront() {\n    if (front == NULL) return;\n    Node* temp = front;\n    front = front->next;\n    if (front) front->prev = NULL;\n    else rear = NULL;\n    delete temp;\n}`,
            python: `def remove_front(self):\n    return self.deque.pop(0)`,
            java: `public int removeFirst() {\n    return deque.removeFirst();\n}`
        },
        remrear: {
            cpp: `void deleteRear() {\n    if (rear == NULL) return;\n    Node* temp = rear;\n    rear = rear->prev;\n    if (rear) rear->next = NULL;\n    else front = NULL;\n    delete temp;\n}`,
            python: `def remove_rear(self):\n    return self.deque.pop()`,
            java: `public int removeLast() {\n    return deque.removeLast();\n}`
        }
    };

    const sleep = () => new Promise(r => setTimeout(r, 2100 - (speedControl ? parseInt(speedControl.value) : 1500)));

    const showCode = (op) => {
        if (!langSelect) return;
        const lang = langSelect.value;
        const opMap = {
            'addfront': 'addfront',
            'addrear': 'addrear',
            'remfront': 'remfront',
            'remrear': 'remrear',
            'search': 'search'
        };
        const cleanOpRaw = op.toLowerCase().replace(' ', '');
        const cleanOp = opMap[cleanOpRaw] || cleanOpRaw;
        
        if (DEQUE_CODE[cleanOp]) {
            if (codeSnippet) codeSnippet.textContent = DEQUE_CODE[cleanOp][lang] || "// Snippet not found";
            if (activeOp) activeOp.textContent = `MODE: ${op.toUpperCase()} (${lang.toUpperCase()})`;
        }
    };

    const updateStats = () => {
        sizeStat.textContent = deque.length;
    };

    const addFront = async () => {
        if (isExecuting) return;
        const val = parseInt(valInput.value);
        if (isNaN(val)) return alert("Enter valid value.");

        isExecuting = true;
        showCode('addfront');
        statusText.textContent = `Adding ${val} to Front...`;

        deque.unshift(val);
        const el = document.createElement('div');
        el.className = 'deque-element new-front';
        el.textContent = val;
        dequeDisplay.insertBefore(el, dequeDisplay.firstChild);

        await sleep();
        el.classList.remove('new-front');
        updateStats();
        isExecuting = false;
        statusText.textContent = "READY";
    };

    const addRear = async () => {
        if (isExecuting) return;
        const val = parseInt(valInput.value);
        if (isNaN(val)) return alert("Enter valid value.");

        isExecuting = true;
        showCode('addrear');
        statusText.textContent = `Adding ${val} to Rear...`;

        deque.push(val);
        const el = document.createElement('div');
        el.className = 'deque-element new-rear';
        el.textContent = val;
        dequeDisplay.appendChild(el);

        await sleep();
        el.classList.remove('new-rear');
        updateStats();
        isExecuting = false;
        statusText.textContent = "READY";
    };

    const removeFront = async () => {
        if (isExecuting || deque.length === 0) return;
        isExecuting = true;
        showCode('remfront');
        const val = deque[0];
        statusText.textContent = `Removing ${val} from Front...`;

        const el = dequeDisplay.firstChild;
        el.style.transform = "translateX(-100px) scale(0.5)";
        el.style.opacity = "0";

        await sleep();
        el.remove();
        deque.shift();
        updateStats();
        isExecuting = false;
        statusText.textContent = "READY";
    };

    const removeRear = async () => {
        if (isExecuting || deque.length === 0) return;
        isExecuting = true;
        showCode('remrear');
        const val = deque[deque.length - 1];
        statusText.textContent = `Removing ${val} from Rear...`;

        const el = dequeDisplay.lastChild;
        el.style.transform = "translateX(100px) scale(0.5)";
        el.style.opacity = "0";

        await sleep();
        el.remove();
        deque.pop();
        updateStats();
        isExecuting = false;
        statusText.textContent = "READY";
    };

    const runSearch = async () => {
        const key = parseInt(valInput.value);
        if (isExecuting || isNaN(key) || deque.length === 0) return;
        isExecuting = true;
        statusText.textContent = `Searching for ${key}...`;

        const elements = document.querySelectorAll('.deque-element');
        for (let i = 0; i < deque.length; i++) {
            elements[i].style.boxShadow = "0 0 30px var(--neon-blue)";
            await sleep();
            elements[i].style.boxShadow = "0 10px 25px rgba(0,0,0,0.5)";
            
            if (deque[i] === key) {
                elements[i].style.background = "var(--success)";
                statusText.textContent = `Found ${key} at index ${i}.`;
                await new Promise(r => setTimeout(r, 1500));
                elements[i].style.background = "";
                break;
            }
        }
        isExecuting = false;
        statusText.textContent = "READY";
    };

    document.getElementById('add-front').onclick = addFront;
    document.getElementById('add-rear').onclick = addRear;
    document.getElementById('remove-front').onclick = removeFront;
    document.getElementById('remove-rear').onclick = removeRear;
    document.getElementById('dq-search').onclick = runSearch;
    document.getElementById('dq-clear').onclick = () => {
        deque = [];
        dequeDisplay.innerHTML = '';
        updateStats();
        statusText.textContent = "Deque reset.";
    };

    langSelect.onchange = () => {
        const parts = activeOp.textContent.split(': ');
        const currentOp = parts.length > 1 ? parts[1].split(' ')[0].toLowerCase() : 'idle';
        if (currentOp !== 'idle') showCode(currentOp);
    };
};

document.addEventListener('DOMContentLoaded', DequeEngine);
