/**
 * Ultimate Hierarchy Lab Engine v6.5
 * Supports: BST, AVL, Heaps, Trie, and Segment visualizations.
 */

const TreeEngine = () => {
    // DOM Elements
    const treeDisplay = document.getElementById('tree-display');
    const treeSvg = document.getElementById('tree-svg');
    const nodeValueInput = document.getElementById('node-value');
    const trieValueInput = document.getElementById('trie-value');
    const statusText = document.getElementById('status-text');
    const codeSnippet = document.getElementById('code-snippet');
    const activeOp = document.getElementById('active-op');
    const treeHeightStat = document.getElementById('tree-height');
    const treeNodesStat = document.getElementById('tree-nodes');
    const langSelect = document.getElementById('lang-select');
    const speedControl = document.getElementById('speed-control');
    const treeTypeSelect = document.getElementById('tree-type');

    const docTitle = document.getElementById('doc-title');
    const docComplexity = document.getElementById('doc-complexity');
    
    // Safer initialization
    const getPCList = (id) => {
        const el = document.getElementById(id);
        return el ? el.querySelector('.pc-list') : null;
    };
    const docPros = getPCList('doc-pros');
    const docCons = getPCList('doc-cons');

    class Node {
        constructor(value) {
            this.value = value;
            this.left = null;
            this.right = null;
            this.parent = null;
            this.children = {}; 
            this.isEndOfWord = false;
            this.x = 0; this.y = 0;
            this.el = null;
            this.height = 1;
            this.color = 'black';
        }
    }

    let root = null;
    let heapArray = [];
    let nodesCount = 0;
    let isExecuting = false;

    const TREE_DATA = {
        bst: {
            title: "Binary Search Tree (BST)",
            complexity: "Search/Insert: O(log N) Avg",
            pros: ["Simple implementation", "Dynamic sizing", "Efficient search"],
            cons: ["Can become unbalanced", "O(N) worst case performance"]
        },
        avl: {
            title: "AVL Tree (Balanced)",
            complexity: "All Operations: O(log N) Guaranteed",
            pros: ["Always balanced", "Fast lookup", "Stable performance"],
            cons: ["Complex rotations", "Higher insert overhead"]
        },
        heap: {
            title: "Binary Max-Heap",
            complexity: "Insert: O(log N), Peek: O(1)",
            pros: ["Efficient Priority Queue", "Array-based mapping", "Fast min/max access"],
            cons: ["Slow arbitrary search", "Limited structure flexibility"]
        },
        trie: {
            title: "Trie (Prefix Tree)",
            complexity: "Insert: O(L) where L is length",
            pros: ["Extremely fast prefix search", "Autocomplete optimized", "Memory sharing"],
            cons: ["Large memory footprint", "Complex node management"]
        },
        redblack: {
            title: "Red-Black Tree",
            complexity: "Operations: O(log N)",
            pros: ["Balanced insertion", "Widely used in STL/Java", "Fewer rotations than AVL"],
            cons: ["Complex coloring rules", "Difficult implementation"]
        }
    };

    const TREE_CODE = {
        bst: {
            insert: {
                cpp: `Node* insert(Node* root, int val) {\n    if (!root) return new Node(val);\n    if (val < root->data) \n        root->left = insert(root->left, val);\n    else \n        root->right = insert(root->right, val);\n    return root;\n}`,
                python: `def insert(root, val):\n    if not root: return Node(val)\n    if val < root.val:\n        root.left = insert(root.left, val)\n    else:\n        root.right = insert(root.right, val)\n    return root`,
                java: `public Node insert(Node root, int val) {\n    if (root == null) return new Node(val);\n    if (val < root.val)\n        root.left = insert(root.left, val);\n    else\n        root.right = insert(root.right, val);\n    return root;\n}`
            },
            search: {
                cpp: `bool search(Node* root, int key) {\n    if (!root) return false;\n    if (root->data == key) return true;\n    if (key < root->data)\n        return search(root->left, key);\n    return search(root->right, key);\n}`,
                python: `def search(root, key):\n    if not root: return False\n    if root.val == key: return True\n    return search(root.left if key < root.val else root.right, key)`,
                java: `public boolean search(Node root, int key) {\n    if (root == null) return false;\n    if (root.val == key) return true;\n    return key < root.val ? search(root.left, key) : search(root.right, key);\n}`
            },
            inorder: {
                cpp: `void inorder(Node* root) {\n    if (!root) return;\n    inorder(root->left);\n    cout << root->data << " ";\n    inorder(root->right);\n}`,
                python: `def inorder(root):\n    if not root: return\n    inorder(root.left)\n    print(root.val)\n    inorder(root.right)`,
                java: `void inorder(Node root) {\n    if (root == null) return;\n    inorder(root.left);\n    System.out.print(root.val + " ");\n    inorder(root.right);\n}`
            }
        },
        avl: {
            insert: {
                cpp: `Node* insert(Node* node, int key) {\n    // 1. Normal BST rotation\n    if (!node) return new Node(key);\n    if (key < node->key) node->left = insert(node->left, key);\n    else node->right = insert(node->right, key);\n\n    // 2. Update height\n    node->height = 1 + max(height(node->left), height(node->right));\n\n    // 3. Get balance and rotate if needed\n    int balance = getBalance(node);\n    if (balance > 1 && key < node->left->key) return rightRotate(node);\n    // ... (other cases)\n}`,
                python: `def insert(self, root, key):\n    if not root: return Node(key)\n    elif key < root.key: root.left = self.insert(root.left, key)\n    else: root.right = self.insert(root.right, key)\n\n    root.height = 1 + max(self.getHeight(root.left), self.getHeight(root.right))\n    balance = self.getBalance(root)\n    # rotations logic...\n    return root`,
                java: `Node insert(Node node, int key) {\n    if (node == null) return (new Node(key));\n    if (key < node.key) node.left = insert(node.left, key);\n    else node.right = insert(node.right, key);\n    node.height = 1 + Math.max(height(node.left), height(node.right));\n    // balance checks...\n    return node;\n}`
            }
        },
        heap: {
            insert: {
                cpp: `void heapifyUp(int idx) {\n    while (idx > 0 && heap[parent(idx)] < heap[idx]) {\n        swap(heap[parent(idx)], heap[idx]);\n        idx = parent(idx);\n    }\n}`,
                python: `def _bubble_up(self, index):\n    parent = (index - 1) // 2\n    if index > 0 and self.heap[index] > self.heap[parent]:\n        self._swap(index, parent)\n        self._bubble_up(parent)`,
                java: `private void heapifyUp(int i) {\n    while (i > 0 && heap[parent(i)] < heap[i]) {\n        swap(parent(i), i);\n        i = parent(i);\n    }\n}`
            }
        },
        trie: {
            insert: {
                cpp: `void insert(string word) {\n    TrieNode* curr = root;\n    for (char c : word) {\n        if (!curr->children.count(c))\n            curr->children[c] = new TrieNode();\n        curr = curr->children[c];\n    }\n    curr->isEnd = true;\n}`,
                python: `def insert(self, word):\n    node = self.root\n    for char in word:\n        if char not in node.children:\n            node.children[char] = TrieNode()\n        node = node.children[char]\n    node.is_end = True`,
                java: `public void insert(String word) {\n    TrieNode curr = root;\n    for (char c : word.toCharArray()) {\n        curr.children.putIfAbsent(c, new TrieNode());\n        curr = curr.children.get(c);\n    }\n    curr.isEnd = true;\n}`
            }
        },
        redblack: {
            insert: {
                cpp: `void fixViolation(Node* &root, Node* &ptr) {\n    Node* parent_ptr = nullptr; Node* grand_parent_ptr = nullptr;\n    while ((ptr != root) && (ptr->color != BLACK) && (ptr->parent->color == RED)) {\n        // Rotations and recoloring logic...\n    }\n    root->color = BLACK;\n}`,
                python: `def _fix_insert(self, node):\n    while node != self.root and node.parent.color == RED:\n        # balancing logic...\n    self.root.color = BLACK`,
                java: `private void fixInsert(Node k) {\n    Node u;\n    while (k.parent.color == RED) {\n        // complex rebalancing...\n    }\n    root.color = BLACK;\n}`
            }
        },
        bfs: {
            cpp: `void bfs(Node* root) {\n    if (!root) return;\n    queue<Node*> q;\n    q.push(root);\n    while (!q.empty()) {\n        Node* curr = q.front(); q.pop();\n        cout << curr->data << " ";\n        if (curr->left) q.push(curr->left);\n        if (curr->right) q.push(curr->right);\n    }\n}`,
            python: `def bfs(root):\n    if not root: return\n    queue = [root]\n    while queue:\n        curr = queue.pop(0)\n        print(curr.val)\n        if curr.left: queue.append(curr.left)\n        if curr.right: queue.append(curr.right)`,
            java: `void bfs(Node root) {\n    if (root == null) return;\n    Queue<Node> q = new LinkedList<>();\n    q.add(root);\n    while (!q.isEmpty()) {\n        Node curr = q.poll();\n        System.out.print(curr.val + " ");\n        if (curr.left != null) q.add(curr.left);\n        if (curr.right != null) q.add(curr.right);\n    }\n}`
        },
        dfs: {
            cpp: `void dfs(Node* root) {\n    if (!root) return;\n    stack<Node*> s;\n    s.push(root);\n    while (!s.empty()) {\n        Node* curr = s.top(); s.pop();\n        process(curr->data);\n        if (curr->right) s.push(curr->right);\n        if (curr->left) s.push(curr->left);\n    }\n}`,
            python: `def dfs(root):\n    if not root: return\n    stack = [root]\n    while stack:\n        curr = stack.pop()\n        print(curr.val)\n        if curr.right: stack.append(curr.right)\n        if curr.left: stack.append(curr.left)`,
            java: `void dfs(Node root) {\n    if (root == null) return;\n    Stack<Node> s = new Stack<>();\n    s.add(root);\n    while (!s.isEmpty()) {\n        Node curr = s.pop();\n        System.out.print(curr.val + " ");\n        if (curr.right != null) s.push(curr.right);\n        if (curr.left != null) s.push(curr.left);\n    }\n}`
        }
    };

    const sleep = () => new Promise(r => setTimeout(r, 2100 - (speedControl ? parseInt(speedControl.value) : 1500)));

    const updateDoc = () => {
        if (!treeTypeSelect) return;
        const type = treeTypeSelect.value;
        const data = TREE_DATA[type];
        if (!data) return;

        if (docTitle) docTitle.textContent = data.title;
        if (docComplexity) docComplexity.textContent = `Time Complexity: ${data.complexity}`;
        
        if (docPros) docPros.innerHTML = data.pros.map(p => `<li>${p}</li>`).join('');
        if (docCons) docCons.innerHTML = data.cons.map(c => `<li>${c}</li>`).join('');
        
        if (nodeValueInput) nodeValueInput.style.display = type === 'trie' ? 'none' : 'block';
        if (trieValueInput) trieValueInput.style.display = type === 'trie' ? 'block' : 'none';

        // Reset code view
        if (codeSnippet) codeSnippet.textContent = "// Select an operation in the lab to see logic";
        if (activeOp) activeOp.textContent = "MODE: IDLE";
    };

    const showCode = (op) => {
        if (!langSelect || !treeTypeSelect) return;
        const lang = langSelect.value;
        const type = treeTypeSelect.value;
        
        const opMap = {
            'insert': 'insert',
            'search': 'search',
            'inorder': 'inorder',
            'preorder': 'inorder',
            'postorder': 'inorder',
            'bfs': 'bfs',
            'dfs': 'dfs'
        };
        const cleanOpRaw = op.toLowerCase().split(' ')[0];
        const cleanOp = opMap[cleanOpRaw] || cleanOpRaw;
        
        let snippet = "// Algorithm logic will load here";
        if (TREE_CODE[cleanOp] && TREE_CODE[cleanOp][lang]) {
            snippet = TREE_CODE[cleanOp][lang];
        } else if (TREE_CODE[type] && TREE_CODE[type][cleanOp]) {
            snippet = TREE_CODE[type][cleanOp][lang] || "// Logic not available";
        } else if (TREE_CODE['bst'] && TREE_CODE['bst'][cleanOp]) {
            snippet = TREE_CODE['bst'][cleanOp][lang] || snippet;
        }

        if (codeSnippet) codeSnippet.textContent = snippet;
        if (activeOp) activeOp.textContent = `MODE: ${op.toUpperCase()}`;
    };

    const updateStats = () => {
        const calcH = (n) => n ? 1 + Math.max(calcH(n.left), calcH(n.right)) : 0;
        if (treeHeightStat) treeHeightStat.textContent = calcH(root);
        if (treeNodesStat) treeNodesStat.textContent = nodesCount;
    };

    const renderTree = () => {
        if (!treeDisplay) return;
        const nodesLayer = Array.from(document.querySelectorAll('.tree-node'));
        nodesLayer.forEach(n => n.remove());
        if (treeSvg) treeSvg.innerHTML = '';
        if (!root) return;
        const cw = treeDisplay.offsetWidth || 800;
        if (treeTypeSelect && treeTypeSelect.value === 'trie') renderTrieRecursive(root, 0, 0, cw);
        else { calcPosStandard(root, 0, 0, cw); drawNode(root); syncLines(root); }
    };

    const calcPosStandard = (n, d, l, r) => {
        if (!n) return;
        n.x = (l + r) / 2; n.y = d * 80 + 40;
        calcPosStandard(n.left, d + 1, l, n.x);
        calcPosStandard(n.right, d + 1, n.x, r);
    };

    const renderTrieRecursive = (n, d, l, r) => {
        if (!n) return;
        n.x = (l + r) / 2; n.y = d * 80 + 40;
        drawNode(n);
        const keys = Object.keys(n.children);
        keys.forEach((k, i) => {
            const p = (r - l) / (keys.length || 1);
            const child = n.children[k];
            renderTrieRecursive(child, d + 1, l + (i*p), l + ((i+1)*p));
            drawLine(n.x, n.y, child.x, child.y);
        });
    };

    const drawNode = (n) => {
        if (!n || !treeDisplay) return;
        const el = document.createElement('div');
        el.className = 'tree-node';
        el.textContent = n.value || 'RT';
        el.style.left = `${n.x - 22.5}px`; el.style.top = `${n.y - 22.5}px`;
        
        if (window.v5Utils) {
            window.v5Utils.initDraggable(el, (newX, newY) => {
                n.x = newX; n.y = newY;
                if (treeSvg) treeSvg.innerHTML = '';
                syncLines(root);
            });
        }

        if (treeTypeSelect) {
            const type = treeTypeSelect.value;
            if (type === 'redblack') {
                el.style.background = n.color === 'red' ? 'var(--danger)' : '#111';
                el.style.borderColor = n.color === 'red' ? '#fff' : 'var(--accent-blue)';
            }
        }

        if (n.isEndOfWord) el.style.borderColor = 'var(--accent-purple)';
        treeDisplay.appendChild(el); n.el = el;
        if (n.left) drawNode(n.left);
        if (n.right) drawNode(n.right);
    };

    const drawLine = (x1, y1, x2, y2) => {
        if (!treeSvg) return;
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", x1); line.setAttribute("y1", y1);
        line.setAttribute("x2", x2); line.setAttribute("y2", y2);
        treeSvg.appendChild(line);
    };

    const syncLines = (n) => {
        if (!n) return;
        if (n.left) { drawLine(n.x, n.y, n.left.x, n.left.y); syncLines(n.left); }
        if (n.right) { drawLine(n.x, n.y, n.right.x, n.right.y); syncLines(n.right); }
    };

    const getH = (n) => n ? n.height : 0;
    const getBalance = (n) => n ? getH(n.left) - getH(n.right) : 0;

    const rotateRight = (y) => {
        let x = y.left; let T2 = x.right;
        x.right = y; y.left = T2;
        y.height = 1 + Math.max(getH(y.left), getH(y.right));
        x.height = 1 + Math.max(getH(x.left), getH(x.right));
        return x;
    };

    const rotateLeft = (x) => {
        let y = x.right; let T2 = y.left;
        y.left = x; x.right = T2;
        x.height = 1 + Math.max(getH(x.left), getH(x.right));
        y.height = 1 + Math.max(getH(y.left), getH(y.right));
        return y;
    };

    const insertAVL = (node, val) => {
        if (!node) return new Node(val);
        if (val < node.value) node.left = insertAVL(node.left, val);
        else if (val > node.value) node.right = insertAVL(node.right, val);
        else return node;

        node.height = 1 + Math.max(getH(node.left), getH(node.right));
        let balance = getBalance(node);

        if (balance > 1 && val < node.left.value) return rotateRight(node);
        if (balance < -1 && val > node.right.value) return rotateLeft(node);
        if (balance > 1 && val > node.left.value) { node.left = rotateLeft(node.left); return rotateRight(node); }
        if (balance < -1 && val < node.right.value) { node.right = rotateRight(node.right); return rotateLeft(node); }
        return node;
    };

    const insertBST = async (val) => {
        const newNode = new Node(val);
        if (!root) { root = newNode; nodesCount++; return; }
        let c = root;
        while (true) {
            if (c.el) c.el.classList.add('highlight'); 
            await sleep(); 
            if (c.el) c.el.classList.remove('highlight');
            if (val < c.value) {
                if (!c.left) { c.left = newNode; break; }
                c = c.left;
            } else {
                if (!c.right) { c.right = newNode; break; }
                c = c.right;
            }
        }
        nodesCount++;
    };

    const insertTrie = async (w) => {
        if (!root) root = new Node('');
        let c = root;
        for (let char of w.toUpperCase()) {
            if (!c.children[char]) { c.children[char] = new Node(char); nodesCount++; }
            c = c.children[char]; renderTree(); await sleep();
        }
        c.isEndOfWord = true;
    };

    const heapifyUp = async (idx) => {
        let i = idx;
        while (i > 0) {
            let p = Math.floor((i - 1) / 2);
            if (heapArray[i] > heapArray[p]) {
                [heapArray[i], heapArray[p]] = [heapArray[p], heapArray[i]];
                root = buildFromHeap(); renderTree(); await sleep();
                i = p;
            } else break;
        }
    };

    const buildFromHeap = () => {
        if (heapArray.length === 0) return null;
        const nodes = heapArray.map(v => new Node(v));
        for (let i = 0; i < nodes.length; i++) {
            if (2 * i + 1 < nodes.length) nodes[i].left = nodes[2 * i + 1];
            if (2 * i + 2 < nodes.length) nodes[i].right = nodes[2 * i + 2];
        }
        return nodes[0];
    };

    const insert = async () => {
        if (isExecuting) return;
        const type = treeTypeSelect ? treeTypeSelect.value : 'bst';
        const val = nodeValueInput ? parseInt(nodeValueInput.value) : 0;
        if (isNaN(val) && type !== 'trie') return;
        
        isExecuting = true;
        try {
            if (statusText) statusText.textContent = "Processing...";
            showCode('insert');
            
            if (type === 'trie') {
                if (trieValueInput) await insertTrie(trieValueInput.value || 'LAB');
            } else if (type === 'avl') {
                root = insertAVL(root, val);
                nodesCount++;
            } else if (type === 'redblack') {
                insertRB(val);
            } else if (type === 'heap') {
                heapArray.push(val);
                root = buildFromHeap();
                nodesCount++;
                renderTree(); await sleep();
                await heapifyUp(heapArray.length - 1);
            } else {
                await insertBST(val);
            }
            
            renderTree(); updateStats();
            if (statusText) statusText.textContent = "READY";
        } finally {
            isExecuting = false;
        }
    };

    const randomInsert = async () => {
        if (isExecuting) return;
        const type = treeTypeSelect ? treeTypeSelect.value : 'bst';
        if (type === 'trie') {
            const words = ["DATA", "TREE", "WASM", "FAST", "LAB", "CODE", "ALGO", "LINK"];
            if (trieValueInput) trieValueInput.value = words[Math.floor(Math.random() * words.length)];
        } else {
            if (nodeValueInput) nodeValueInput.value = Math.floor(Math.random() * 90) + 10;
        }
        await insert();
    };

    const runSearch = async () => {
        if (isExecuting || !root || !nodeValueInput) return;
        const val = parseInt(nodeValueInput.value);
        if (isNaN(val)) return;
        isExecuting = true;
        try {
            showCode('search');

            let curr = root;
            while (curr) {
                if (curr.el) curr.el.classList.add('highlight');
                if (statusText) statusText.textContent = `Comparing ${val} with ${curr.value}...`;
                await sleep();
                if (curr.value === val) {
                    if (curr.el) curr.el.classList.add('traversed');
                    if (statusText) statusText.textContent = `Found ${val}!`;
                    await new Promise(r => setTimeout(r, 1000));
                    if (curr.el) {
                        curr.el.classList.remove('traversed');
                        curr.el.classList.remove('highlight');
                    }
                    break;
                }
                if (curr.el) curr.el.classList.remove('highlight');
                curr = val < curr.value ? curr.left : curr.right;
            }
        } finally {
            isExecuting = false;
        }
    };

    const runTraversal = async (mode) => {
        if (isExecuting || !root) return;
        isExecuting = true;
        try {
            if (statusText) statusText.textContent = `Running ${mode.toUpperCase()} Traversal...`;
            showCode(mode);
            
            const path = [];
            const traverse = (node) => {
                if (!node) return;
                if (mode === 'preorder') path.push(node);
                traverse(node.left);
                if (mode === 'inorder') path.push(node);
                traverse(node.right);
                if (mode === 'postorder') path.push(node);
            };
            
            if (mode === 'bfs') {
                const q = [root];
                while (q.length) {
                    const n = q.shift();
                    path.push(n);
                    if (n.left) q.push(n.left);
                    if (n.right) q.push(n.right);
                }
            } else if (mode === 'dfs') {
                const s = [root];
                while (s.length) {
                    const n = s.pop();
                    path.push(n);
                    if (n.right) s.push(n.right);
                    if (n.left) s.push(n.left);
                }
            } else {
                traverse(root);
            }
            
            for (let node of path) {
                if (node.el) {
                    node.el.classList.add('traversed');
                    if (statusText) statusText.textContent = `Visiting Node: ${node.value || 'RT'}`;
                    await sleep();
                    node.el.classList.remove('traversed');
                }
            }
            
            if (statusText) statusText.textContent = "Traversal Complete.";
        } finally {
            isExecuting = false;
            if (activeOp) activeOp.textContent = "MODE: IDLE";
        }
    };

    const insertRB = (val) => {
        const newNode = new Node(val);
        newNode.color = 'red';
        if (!root) {
            newNode.color = 'black';
            root = newNode;
        } else {
            let curr = root;
            while(true) {
                if (val < curr.value) {
                    if (!curr.left) { curr.left = newNode; newNode.parent = curr; break; }
                    curr = curr.left;
                } else {
                    if (!curr.right) { curr.right = newNode; newNode.parent = curr; break; }
                    curr = curr.right;
                }
            }
            if (newNode.parent && newNode.parent.color === 'red') {
                newNode.color = 'red';
                newNode.parent.color = 'black';
            }
        }
        nodesCount++;
    };

    const bind = (id, func) => {
        const el = document.getElementById(id);
        if (el) el.onclick = func;
    };

    bind('search-btn', runSearch);
    bind('inorder-btn', () => runTraversal('inorder'));
    bind('preorder-btn', () => runTraversal('preorder'));
    bind('postorder-btn', () => runTraversal('postorder'));
    bind('bfs-btn', () => runTraversal('bfs'));
    bind('dfs-btn', () => runTraversal('dfs'));
    bind('random-insert', randomInsert);
    bind('insert-btn', insert);
    bind('clear-tree', () => { root = null; heapArray = []; nodesCount = 0; renderTree(); updateStats(); });

    if (treeTypeSelect) {
        treeTypeSelect.onchange = () => { root = null; heapArray = []; nodesCount = 0; updateDoc(); renderTree(); updateStats(); };
    }
    
    if (langSelect) {
        langSelect.onchange = () => {
            if (activeOp) {
                const parts = activeOp.textContent.split(': ');
                const currentOp = parts.length > 1 ? parts[1].split(' ')[0].toLowerCase() : 'idle';
                showCode(currentOp);
            }
        };
    }

    window.onresize = renderTree;

    const urlParams = new URLSearchParams(window.location.search);
    const typeParam = urlParams.get('type');
    if (typeParam && TREE_DATA[typeParam] && treeTypeSelect) {
        treeTypeSelect.value = typeParam;
    }

    updateDoc(); renderTree();
};

document.addEventListener('DOMContentLoaded', TreeEngine);
