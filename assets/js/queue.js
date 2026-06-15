/**
 * Queue Engine v4.0
 */

const QueueEngine = () => {
    const queueDisplay = document.getElementById('queue-display');
    const elementValueInput = document.getElementById('element-value');
    const statusText = document.getElementById('status-text');
    const codeSnippet = document.getElementById('code-snippet');
    const activeOp = document.getElementById('active-op');
    const frontStat = document.getElementById('q-front');
    const rearStat = document.getElementById('q-rear');
    const frontLabel = document.getElementById('front-label');
    const rearLabel = document.getElementById('rear-label');
    const langSelect = document.getElementById('lang-select');
    const speedControl = document.getElementById('speed-control');

    // Document Elements
    const docTitle = document.querySelector('.doc-card h2');
    const docComplexity = document.querySelector('.complexity-chip');
    const docPros = document.querySelector('.pro-col ul');
    const docCons = document.querySelector('.con-col ul');

    let queue = [];
    let isExecuting = false;

    const QUEUE_CODE = {
        enqueue: {
            cpp: `void enqueue(int data) {\n    Node* newNode = new Node(data);\n    if (rear == NULL) {\n        front = rear = newNode;\n        return;\n    }\n    rear->next = newNode;\n    rear = newNode;\n}`,
            python: `def enqueue(self, data):\n    self.queue.append(data)`,
            java: `public void enqueue(int data) {\n    queue.add(data);\n}`
        },
        dequeue: {
            cpp: `void dequeue() {\n    if (front == NULL) return;\n    Node* temp = front;\n    front = front->next;\n    if (front == NULL) rear = NULL;\n    delete temp;\n}`,
            python: `def dequeue(self):\n    if not self.is_empty():\n        return self.queue.pop(0)`,
            java: `public int dequeue() {\n    if (isEmpty()) return -1;\n    return queue.remove(0);\n}`
        },
        search: {
            cpp: `int search(int key) {\n    Node* temp = front; int idx = 0;\n    while(temp) {\n        if (temp->data == key) return idx;\n        temp = temp->next; idx++;\n    }\n    return -1;\n}`,
            python: `def search(self, key):\n    try: return self.queue.index(key)\n    except ValueError: return -1`,
            java: `public int search(int key) {\n    return queue.indexOf(key);\n}`
        },
        sort: {
            cpp: `void sortQueue() {\n    // Note: Queues are typically not sorted directly,\n    // but we can sort the underlying data.\n    std::sort(queue.begin(), queue.end());\n}`,
            python: `def sort_queue(self):\n    self.queue.sort()`,
            java: `public void sortQueue() {\n    Collections.sort(queue);\n}`
        }
    };

    const sleep = () => new Promise(r => setTimeout(r, 2100 - (speedControl ? parseInt(speedControl.value) : 1500)));

    const updateDoc = () => {
        if (!docTitle) return;
        docTitle.textContent = "Queue (FIFO)";
        if (docComplexity) docComplexity.textContent = "Time Complexity: O(1) for Enqueue/Dequeue";
        if (docPros) docPros.innerHTML = `<li>Ensures orderly processing</li><li>Constant time O(1) ops</li><li>Ideal for CPU scheduling</li>`;
        if (docCons) docCons.innerHTML = `<li>Restricted access (Ends only)</li><li>Linear Queue has memory waste</li><li>Wait time increases with size</li>`;
        
        // Dynamic Examples & Apps
        const examplesBox = document.querySelector('.info-box');
        const appsBox = document.querySelector('.doc-card:last-child');
        
        if (examplesBox) {
            examplesBox.innerHTML = `<p style="color: var(--accent-blue); font-weight: 700; margin-bottom: 10px;">Step-by-Step Example</p><p style="font-size: 0.85rem; color: var(--text-secondary);">Enqueue 10 at rear. Enqueue 20. Queue is [10, 20] (Front: 10, Rear: 20). Dequeue returns 10.</p>`;
        }
        if (appsBox) {
            appsBox.innerHTML = `<div class="doc-section-title">Applications</div><div class="info-item">CPU Task Scheduling</div><div class="info-item">Printer spooling / Request queues</div><div class="info-item">Broadcasting in networks (Routers)</div>`;
        }
    };

    const updateLabels = () => {
        if (queue.length === 0) {
            if (frontLabel) frontLabel.classList.add('hide');
            if (rearLabel) rearLabel.classList.add('hide');
            if (frontStat) frontStat.textContent = '-1';
            if (rearStat) rearStat.textContent = '-1';
            return;
        }

        const elements = document.querySelectorAll('.queue-element');
        if (elements.length === 0) return;
        const first = elements[0].getBoundingClientRect();
        const last = elements[elements.length - 1].getBoundingClientRect();
        const container = queueDisplay.getBoundingClientRect();

        if (frontLabel) {
            frontLabel.classList.remove('hide');
            frontLabel.style.left = `${first.left - container.left + (first.width / 2) - 20}px`;
        }
        if (rearLabel) {
            rearLabel.classList.remove('hide');
            rearLabel.style.left = `${last.left - container.left + (last.width / 2) - 20}px`;
        }

        if (frontStat) frontStat.textContent = queue[0];
        if (rearStat) rearStat.textContent = queue[queue.length - 1];
    };

    const showCode = (op) => {
        if (!langSelect) return;
        const lang = langSelect.value;
        const opMap = {
            'enqueue': 'enqueue',
            'dequeue': 'dequeue',
            'search': 'search',
            'sort': 'sort'
        };
        const cleanOpRaw = op.toLowerCase().split(' ')[0];
        const cleanOp = opMap[cleanOpRaw] || cleanOpRaw;
        
        if (QUEUE_CODE[cleanOp]) {
            if (codeSnippet) codeSnippet.textContent = QUEUE_CODE[cleanOp][lang] || "// Snippet not found";
            if (activeOp) activeOp.textContent = `MODE: ${op.toUpperCase()} (${lang.toUpperCase()})`;
        }
    };

    const enqueue = async () => {
        if (isExecuting) return;
        const val = parseInt(elementValueInput.value);
        if (isNaN(val)) return alert("Enter a valid value.");

        isExecuting = true;
        try {
            showCode('enqueue');
            statusText.textContent = `Enqueuing ${val} at rear...`;

            queue.push(val);
            const el = document.createElement('div');
            el.className = 'queue-element';
            el.id = `q-el-${Date.now()}`;
            el.textContent = val;
            queueDisplay.appendChild(el);

            await sleep();
            updateLabels();
            statusText.textContent = `Enqueued ${val}.`;
        } finally {
            isExecuting = false;
        }
    };

    const dequeue = async () => {
        if (isExecuting || queue.length === 0) return;

        isExecuting = true;
        try {
            showCode('dequeue');
            const val = queue[0];
            statusText.textContent = `Dequeuing ${val} from front...`;

            const el = queueDisplay.querySelector('.queue-element');
            if (el) {
                el.classList.add('dequeue');
                await sleep();
                el.remove();
                queue.shift();
                updateLabels();
                statusText.textContent = `Dequeued ${val}.`;
            }
        } finally {
            isExecuting = false;
        }
    };

    const runSearch = async () => {
        const key = parseInt(elementValueInput.value);
        if (isExecuting || isNaN(key) || queue.length === 0) return;
        isExecuting = true;
        try {
            showCode('search');
            statusText.textContent = `Searching for ${key}...`;
            
            const elements = document.querySelectorAll('.queue-element');
            let foundIdx = -1;
            
            for (let i = 0; i < queue.length; i++) {
                elements[i].style.boxShadow = "0 0 20px var(--neon-blue)";
                await sleep();
                elements[i].style.boxShadow = "none";
                
                if (queue[i] === key) {
                    foundIdx = i;
                    elements[i].style.background = "var(--neon-green)";
                    statusText.textContent = `Found ${key} at index ${i}.`;
                    break;
                }
            }
            
            if (foundIdx === -1) statusText.textContent = `${key} not found in queue.`;
            await new Promise(r => setTimeout(r, 1000));
            elements.forEach(el => el.style.background = "");
        } finally {
            isExecuting = false;
        }
    };

    const runSort = async () => {
        if (isExecuting || queue.length < 2) return;
        isExecuting = true;
        try {
            showCode('sort');
            statusText.textContent = "Sorting queue data...";
            
            const elements = queueDisplay.querySelectorAll('.queue-element');
            
            // For visualization, we'll use a simple bubble sort on the elements
            for (let i = 0; i < queue.length; i++) {
                for (let j = 0; j < queue.length - i - 1; j++) {
                    const el1 = elements[j];
                    const el2 = elements[j+1];
                    
                    el1.style.boxShadow = "0 0 20px var(--neon-blue)";
                    el2.style.boxShadow = "0 0 20px var(--neon-blue)";
                    await sleep();
                    
                    if (queue[j] > queue[j+1]) {
                        // Swap data
                        let temp = queue[j];
                        queue[j] = queue[j+1];
                        queue[j+1] = temp;
                        
                        el1.textContent = queue[j];
                        el2.textContent = queue[j+1];
                        el1.style.background = "var(--neon-red)";
                        el2.style.background = "var(--neon-red)";
                        await sleep();
                        el1.style.background = "";
                        el2.style.background = "";
                    }
                    el1.style.boxShadow = "none";
                    el2.style.boxShadow = "none";
                }
            }
            updateLabels();
            statusText.textContent = "Sorting complete.";
        } finally {
            isExecuting = false;
        }
    };

    document.getElementById('enqueue-btn').onclick = enqueue;
    document.getElementById('dequeue-btn').onclick = dequeue;
    document.getElementById('queue-search').onclick = runSearch;
    document.getElementById('queue-sort').onclick = runSort;
    document.getElementById('clear-queue').onclick = () => {
        queue = [];
        queueDisplay.innerHTML = '';
        updateLabels();
        statusText.textContent = "Queue cleared.";
    };
    
    if (langSelect) {
        langSelect.onchange = () => {
            const parts = activeOp.textContent.split(': ');
            const currentOp = parts.length > 1 ? parts[1].split(' ')[0].toLowerCase() : 'idle';
            if (currentOp !== 'idle') showCode(currentOp);
        };
    }

    updateDoc();
};

document.addEventListener('DOMContentLoaded', QueueEngine);
