#include <iostream>
#include <emscripten/emscripten.h>

using namespace std;

// ================= NODE STRUCTURE =================
struct Node {
    int data;
    Node* next;
};

// ============== SINGLY LINKED LIST CLASS ==============
class SinglyLinkedList {
private:
    Node* head;

public:
    SinglyLinkedList() {
        head = nullptr;
    }

    // ================= INSERT AT START =================
    void insertAtStart(int data) {
        Node* temp = new Node{data, head};
        head = temp;
    }

    // ================= INSERT AT END =================
    void insertAtEnd(int data) {
        Node* temp = new Node{data, nullptr};
        if (head == nullptr) {
            head = temp;
            return;
        }
        Node* current = head;
        while (current->next != nullptr) {
            current = current->next;
        }
        current->next = temp;
    }

    // ================= INSERT AT POSITION =================
    void insertAtPosition(int data, int pos) {
        if (pos <= 1) {
            insertAtStart(data);
            return;
        }
        Node* current = head;
        for (int i = 1; i < pos - 1 && current != nullptr; i++) {
            current = current->next;
        }
        if (current == nullptr) {
            cout << "Invalid Position\n";
            return;
        }
        Node* temp = new Node{data, current->next};
        current->next = temp;
    }

    // ================= DELETE FROM START =================
    void deleteFromStart() {
        if (head == nullptr) {
            cout << "List is empty\n";
            return;
        }
        Node* temp = head;
        head = head->next;
        delete temp;
    }

    // ================= DELETE FROM END =================
    void deleteFromEnd() {
        if (head == nullptr) {
            cout << "List is empty\n";
            return;
        }
        if (head->next == nullptr) {
            delete head;
            head = nullptr;
            return;
        }
        Node* current = head;
        while (current->next->next != nullptr) {
            current = current->next;
        }
        delete current->next;
        current->next = nullptr;
    }

    // ================= DELETE AT POSITION =================
    void deleteAtPosition(int pos) {
        if (head == nullptr) {
            cout << "List is empty\n";
            return;
        }
        if (pos == 1) {
            deleteFromStart();
            return;
        }
        Node* current = head;
        for (int i = 1; i < pos - 1 && current != nullptr; i++) {
            current = current->next;
        }
        if (current == nullptr || current->next == nullptr) {
            cout << "Invalid Position\n";
            return;
        }
        Node* temp = current->next;
        current->next = temp->next;
        delete temp;
    }

    // ================= SEARCH =================
    int search(int key) {
        Node* current = head;
        int pos = 1;
        while (current != nullptr) {
            if (current->data == key) return pos;
            current = current->next;
            pos++;
        }
        return -1;
    }

    // ================= DISPLAY =================
    void display() {
        if (head == nullptr) {
            cout << "List is Empty\n";
            return;
        }
        Node* current = head;
        while (current != nullptr) {
            cout << current->data << " -> ";
            current = current->next;
        }
        cout << "NULL\n";
    }

    // ================= MERGE SORT =================
    Node* sortedMerge(Node* a, Node* b) {
        Node* result = nullptr;
        if (a == nullptr) return b;
        if (b == nullptr) return a;
        if (a->data <= b->data) {
            result = a;
            result->next = sortedMerge(a->next, b);
        } else {
            result = b;
            result->next = sortedMerge(a, b->next);
        }
        return result;
    }

    void splitList(Node* source, Node** frontRef, Node** backRef) {
        Node* fast;
        Node* slow;
        slow = source;
        fast = source->next;
        while (fast != nullptr) {
            fast = fast->next;
            if (fast != nullptr) {
                slow = slow->next;
                fast = fast->next;
            }
        }
        *frontRef = source;
        *backRef = slow->next;
        slow->next = nullptr;
    }

    void mergeSort(Node** headRef) {
        Node* head = *headRef;
        Node* a;
        Node* b;
        if ((head == nullptr) || (head->next == nullptr)) return;
        splitList(head, &a, &b);
        mergeSort(&a);
        mergeSort(&b);
        *headRef = sortedMerge(a, b);
    }

    void sort() {
        mergeSort(&head);
    }

    // ================= EXPORTED FUNCTIONS FOR WASM =================
    // These will be used by JavaScript to interact with the C++ list
    Node* getHead() { return head; }
};

// Singleton instance for the platform
SinglyLinkedList list;

extern "C" {
    EMSCRIPTEN_KEEPALIVE
    void insert_start(int data) {
        list.insertAtStart(data);
    }

    EMSCRIPTEN_KEEPALIVE
    void insert_end(int data) {
        list.insertAtEnd(data);
    }

    EMSCRIPTEN_KEEPALIVE
    void delete_start() {
        list.deleteFromStart();
    }

    EMSCRIPTEN_KEEPALIVE
    void sort_list() {
        list.sort();
    }

    EMSCRIPTEN_KEEPALIVE
    void display_list() {
        list.display();
    }
}

int main() {
    cout << "Singly Linked List Initialized\n";
    return 0;
}
