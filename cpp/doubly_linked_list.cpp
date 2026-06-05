#include <iostream>
#include <emscripten/emscripten.h>

using namespace std;

// ================= NODE STRUCTURE =================
struct Node {
    int data;
    Node* next;
    Node* prev;
};

// ============== DOUBLY LINKED LIST CLASS ==============
class DoublyLinkedList {
private:
    Node* head;

public:
    DoublyLinkedList() {
        head = nullptr;
    }

    // ================= INSERT AT START =================
    void insertAtStart(int data) {
        Node* temp = new Node{data, head, nullptr};
        if (head != nullptr) {
            head->prev = temp;
        }
        head = temp;
    }

    // ================= INSERT AT END =================
    void insertAtEnd(int data) {
        Node* temp = new Node{data, nullptr, nullptr};
        if (head == nullptr) {
            head = temp;
            return;
        }
        Node* current = head;
        while (current->next != nullptr) {
            current = current->next;
        }
        current->next = temp;
        temp->prev = current;
    }

    // ================= DELETE FROM START =================
    void deleteFromStart() {
        if (head == nullptr) {
            cout << "List is empty\n";
            return;
        }
        Node* temp = head;
        head = head->next;
        if (head != nullptr) {
            head->prev = nullptr;
        }
        delete temp;
    }

    // ================= DISPLAY =================
    void display() {
        if (head == nullptr) {
            cout << "List is empty\n";
            return;
        }
        Node* current = head;
        while (current != nullptr) {
            cout << current->data << " <-> ";
            current = current->next;
        }
        cout << "NULL\n";
    }
};

DoublyLinkedList d_list;

extern "C" {
    EMSCRIPTEN_KEEPALIVE
    void d_insert_start(int data) {
        d_list.insertAtStart(data);
    }

    EMSCRIPTEN_KEEPALIVE
    void d_insert_end(int data) {
        d_list.insertAtEnd(data);
    }

    EMSCRIPTEN_KEEPALIVE
    void d_delete_start() {
        d_list.deleteFromStart();
    }

    EMSCRIPTEN_KEEPALIVE
    void d_display_list() {
        d_list.display();
    }
}

int main() {
    cout << "Doubly Linked List Initialized\n";
    return 0;
}
