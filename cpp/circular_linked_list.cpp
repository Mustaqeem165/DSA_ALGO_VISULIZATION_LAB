#include <iostream>
#include <emscripten/emscripten.h>

using namespace std;

// ================= NODE STRUCTURE =================
struct Node {
    int data;
    Node* next;
};

// ============== CIRCULAR LINKED LIST CLASS ==============
class CircularLinkedList {
private:
    Node* head;

public:
    CircularLinkedList() {
        head = nullptr;
    }

    // ================= INSERT AT START =================
    void insertAtStart(int data) {
        Node* temp = new Node{data, nullptr};
        if (head == nullptr) {
            head = temp;
            temp->next = head;
            return;
        }
        Node* current = head;
        while (current->next != head) {
            current = current->next;
        }
        temp->next = head;
        current->next = temp;
        head = temp;
    }

    // ================= INSERT AT END =================
    void insertAtEnd(int data) {
        Node* temp = new Node{data, nullptr};
        if (head == nullptr) {
            head = temp;
            temp->next = head;
            return;
        }
        Node* current = head;
        while (current->next != head) {
            current = current->next;
        }
        current->next = temp;
        temp->next = head;
    }

    // ================= DELETE FROM START =================
    void deleteFromStart() {
        if (head == nullptr) {
            cout << "List is empty\n";
            return;
        }
        if (head->next == head) {
            delete head;
            head = nullptr;
            return;
        }
        Node* current = head;
        while (current->next != head) {
            current = current->next;
        }
        Node* temp = head;
        head = head->next;
        current->next = head;
        delete temp;
    }

    // ================= DISPLAY =================
    void display() {
        if (head == nullptr) {
            cout << "List is empty\n";
            return;
        }
        Node* current = head;
        do {
            cout << current->data << " -> ";
            current = current->next;
        } while (current != head);
        cout << "(Head)\n";
    }
};

CircularLinkedList c_list;

extern "C" {
    EMSCRIPTEN_KEEPALIVE
    void c_insert_start(int data) {
        c_list.insertAtStart(data);
    }

    EMSCRIPTEN_KEEPALIVE
    void c_insert_end(int data) {
        c_list.insertAtEnd(data);
    }

    EMSCRIPTEN_KEEPALIVE
    void c_delete_start() {
        c_list.deleteFromStart();
    }

    EMSCRIPTEN_KEEPALIVE
    void c_display_list() {
        c_list.display();
    }
}

int main() {
    cout << "Circular Linked List Initialized\n";
    return 0;
}
