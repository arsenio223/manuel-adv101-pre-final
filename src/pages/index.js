// src/pages/index.js
import { useState, useEffect } from 'react';

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showMarkDoneModal, setShowMarkDoneModal] = useState(false);
  const [currentTodo, setCurrentTodo] = useState(null);
  const [newTodo, setNewTodo] = useState({
    title: '',
    description: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('todos');

  // Sample initial data
  useEffect(() => {
    const sampleTodos = [
      {
        id: '1700445601',
        title: 'Grocery Shopping',
        description: 'Pick up milk, eggs, cheese, and fresh produce from the market.',
        dateCreated: 'November 20, 2025 09:23 PM',
        dateCompleted: 'November 22, 2025 02:50 PM',
        completed: true
      },
      {
        id: '1700445602',
        title: 'Pay Utility Bills',
        description: 'Ensure electricity and internet bills are paid before the due date (Friday).',
        dateCreated: 'November 20, 2025 09:23 PM',
        dateCompleted: null,
        completed: false
      },
      {
        id: '1700445603',
        title: 'Call Mom',
        description: 'Check in and finalize plans for the upcoming holiday weekend.',
        dateCreated: 'November 20, 2025 09:23 PM',
        dateCompleted: null,
        completed: false
      },
      {
        id: '1700445604',
        title: 'Car Wash',
        description: 'Take the car to the wash and check the tire pressure.',
        dateCreated: 'November 20, 2025 09:23 PM',
        dateCompleted: null,
        completed: false
      },
      {
        id: '1700445605',
        title: 'Book Appointment',
        description: 'Schedule the annual physical check-up with Dr. Peterson.',
        dateCreated: 'November 20, 2025 09:23 PM',
        dateCompleted: null,
        completed: false
      }
    ];
    setTodos(sampleTodos);
  }, []);

  // Filter todos based on active tab and search
  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         todo.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'completed') {
      return todo.completed && matchesSearch;
    } else {
      return !todo.completed && matchesSearch;
    }
  });

  const handleAddTodo = () => {
    if (newTodo.title.trim() && newTodo.description.trim()) {
      const newTodoItem = {
        id: Date.now().toString(),
        title: newTodo.title,
        description: newTodo.description,
        dateCreated: new Date().toLocaleString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        dateCompleted: null,
        completed: false
      };
      
      setTodos([newTodoItem, ...todos]);
      setNewTodo({ title: '', description: '' });
      setShowAddModal(false);
    }
  };

  const handleUpdateTodo = () => {
    if (newTodo.title.trim() && newTodo.description.trim()) {
      setTodos(todos.map(todo =>
        todo.id === currentTodo.id
          ? {
              ...todo,
              title: newTodo.title,
              description: newTodo.description,
              dateCreated: new Date().toLocaleString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })
            }
          : todo
      ));
      setNewTodo({ title: '', description: '' });
      setShowAddModal(false);
      setIsEditing(false);
      setCurrentTodo(null);
    }
  };

  const handleDelete = (todo) => {
    setCurrentTodo(todo);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setTodos(todos.filter(t => t.id !== currentTodo.id));
    setShowDeleteModal(false);
    setCurrentTodo(null);
  };

  const handleMarkDone = (todo) => {
    setCurrentTodo(todo);
    setShowMarkDoneModal(true);
  };

  const confirmMarkDone = () => {
    const completedDate = new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    setTodos(todos.map(t =>
      t.id === currentTodo.id
        ? { 
            ...t, 
            completed: true,
            dateCompleted: completedDate
          }
        : t
    ));
    setShowMarkDoneModal(false);
    setCurrentTodo(null);
  };

  const handleEdit = (todo) => {
    setCurrentTodo(todo);
    setNewTodo({
      title: todo.title,
      description: todo.description
    });
    setIsEditing(true);
    setShowAddModal(true);
  };

  // Icons from your screenshot
  const CheckIcon = () => (
    <span style={{ color: '#22c55e', fontSize: '16px', fontWeight: 'bold' }}>✓</span>
  );

  const CheckIconIncomplete = () => (
    <span style={{ color: '#6b7280', fontSize: '16px', fontWeight: 'bold' }}>✓</span>
  );

  const EditIcon = () => (
    <span style={{ color: '#3b82f6', fontSize: '14px' }}>✎</span>
  );

  const DeleteIcon = () => (
    <span style={{ color: '#ef4444', fontSize: '14px', fontWeight: 'bold' }}>✕</span>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Search...</h1>
          <button
            onClick={() => {
              setNewTodo({ title: '', description: '' });
              setIsEditing(false);
              setShowAddModal(true);
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add Todo
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveTab('todos')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'todos'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-2 font-medium ${
              activeTab === 'completed'
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Completed
          </button>
        </div>

        {/* Table */}
        <div className="overflow-hidden border border-gray-200 rounded-lg shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 py-3 text-left font-semibold">ID</th>
                <th className="p-4 py-3 text-left font-semibold">Title</th>
                <th className="p-4 py-3 text-left font-semibold">Description</th>
                <th className="p-4 py-3 text-left font-semibold">Date Created/Updated</th>
                {activeTab === 'completed' && (
                  <th className="p-4 py-3 text-left font-semibold">Date Completed</th>
                )}
                {activeTab === 'todos' && (
                  <th className="p-4 py-3 text-left font-semibold">Action</th>
                )}
              </tr>
            </thead>
            <tbody>
              {filteredTodos.map((todo) => (
                <tr key={todo.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4 py-3">{todo.id}</td>
                  <td className="p-4 py-3 font-medium">{todo.title}</td>
                  <td className="p-4 py-3 text-gray-600">{todo.description}</td>
                  <td className="p-4 py-3 text-gray-500">{todo.dateCreated}</td>
                  
                  {/* Completed Tab - Show Date Completed without Action buttons */}
                  {activeTab === 'completed' && (
                    <td className="p-4 py-3 text-gray-500">{todo.dateCompleted}</td>
                  )}
                  
                  {/* Todos Tab - Show Action buttons */}
                  {activeTab === 'todos' && (
                    <td className="p-4 py-3">
                      <div className="flex items-center gap-3">
                        {/* Edit Button - FIRST */}
                        <button
                          onClick={() => handleEdit(todo)}
                          className="hover:opacity-70 transition-opacity"
                          title="Edit"
                        >
                          <EditIcon />
                        </button>
                        
                        {/* Delete Button - MIDDLE */}
                        <button
                          onClick={() => handleDelete(todo)}
                          className="hover:opacity-70 transition-opacity"
                          title="Delete"
                        >
                          <DeleteIcon />
                        </button>
                        
                        {/* Check Button - LAST */}
                        <button
                          onClick={() => handleMarkDone(todo)}
                          className="hover:opacity-70 transition-opacity"
                          title="Mark as done"
                        >
                          <CheckIconIncomplete />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add/Edit Todo Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-semibold mb-4">Add New Todo</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <strong>Title</strong>
                  </label>
                  <input
                    type="text"
                    value={newTodo.title}
                    onChange={(e) => setNewTodo({...newTodo, title: e.target.value})}
                    placeholder={isEditing ? "Pay Utility Bills" : "Enter todo title"}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <strong>Description</strong>
                  </label>
                  <textarea
                    value={newTodo.description}
                    onChange={(e) => setNewTodo({...newTodo, description: e.target.value})}
                    placeholder={isEditing ? "Ensure electricity and internet bills are paid before the due date (Friday)." : "Enter todo description"}
                    rows="3"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <strong>Created/Update</strong>
                  </label>
                  <div className="text-gray-600 space-y-1">
                    <div>November 20, 2025</div>
                    <div>November 20, 2025</div>
                    <div>November 20, 2025</div>
                    <div>November 20, 2025</div>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setNewTodo({ title: '', description: '' });
                    setIsEditing(false);
                  }}
                  className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={isEditing ? handleUpdateTodo : handleAddTodo}
                  className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {isEditing ? 'Update' : 'Create'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-semibold mb-4">adv-crud-demo.vercel.app says</h2>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete "{currentTodo?.title}"?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mark as Done Confirmation Modal */}
        {showMarkDoneModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-semibold mb-4">adv-crud-demo.vercel.app says</h2>
              <p className="text-gray-600 mb-6">
                Mark "{currentTodo?.title}" as done?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowMarkDoneModal(false)}
                  className="flex-1 py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmMarkDone}
                  className="flex-1 py-2 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}