import React, { useState } from "react";
import { Search } from "lucide-react";
import Svg from '../assets/img/svg.png'

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const textColor = darkMode ? "text-white" : "text-black";
  

  const handleAddTask = () => {
    if (!input.trim()) return;
    if (editingId) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingId
            ? { ...task, text: input, editedAt: new Date().toLocaleString() }
            : task
        )
      );
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        text: input,
        completed: false,
        createdAt: new Date().toLocaleString(),
        editedAt: null,
      };
      setTasks([...tasks, newTask]);
    }
    setInput("");
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleEdit = (task) => {
    setInput(task.text);
    setEditingId(task.id);
    setIsModalOpen(true); 
  };

  const handleToggle = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };



  return (
    <div
      className={`min-h-screen flex flex-col items-center p-6 cursor-pointer transition-all duration-300
        ${darkMode ? "bg-[#3f3e3e] text-white" : "bg-gray-100 text-gray-800"}`}
    >
      <div className="container1">
        <h1 className="font-medium text-center text-[26px]  ${textColor} mb-6">
          TODO LIST
        </h1>

        <div>
          <div className="flex items-center gap-3 mb-4">
            <div>
              <div className="relative w-full">
                <Search className="absolute right-3 top-2.5 text-gray-400 dark:text-white w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search note..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="w-[595px] border placeholder-seriy dark:text-white border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
            </div>
            <div className="w-[85px] h-[38px] p-2 rounded-[5px] bg-[#6c63ff]">
              <select className="font-medium text-lg leading-[100%] uppercase text-white">
                <option value="all">all</option>
                <option value="all">alll</option>
                <option value="all">alll</option>
              </select>
            </div>
            
            <div
              onClick={() => setDarkMode(!darkMode)}
              className="cursor-pointer select-none w-[38px] h-[38px] rounded-[5px] bg-[#6c63ff] p-2"
            >
              {darkMode ? (
              
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  stroke="white"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12.1576 1.15764C12.1576 0.518299 11.6394 0 11 0C10.3606 0 9.84235 0.518299 9.84235 1.15764V1.73887C9.84235 2.37822 10.3606 2.89651 11 2.89651C11.6394 2.89651 12.1576 2.37822 12.1576 1.73887V1.15764ZM18.7782 4.85893C19.2302 4.40683 19.2302 3.67386 18.7782 3.22177C18.3261 2.76969 17.5931 2.76969 17.141 3.22177L16.73 3.63282C16.2779 4.08492 16.2779 4.81789 16.73 5.26998C17.182 5.72206 17.915 5.72206 18.3671 5.26998L18.7782 4.85893ZM4.85889 3.22184C4.40681 2.76976 3.67383 2.76976 3.22175 3.22184C2.76967 3.67393 2.76967 4.4069 3.22175 4.859L3.63273 5.26998C4.08483 5.72206 4.8178 5.72206 5.26989 5.26998C5.72197 4.81789 5.72197 4.08492 5.26989 3.63282L4.85889 3.22184ZM1.15764 9.84235C0.518299 9.84235 0 10.3606 0 11C0 11.6394 0.518299 12.1576 1.15764 12.1576H1.73884C2.37819 12.1576 2.89648 11.6394 2.89648 11C2.89648 10.3606 2.37819 9.84235 1.73884 9.84235H1.15764ZM20.2611 9.84235C19.6217 9.84235 19.1035 10.3606 19.1035 11C19.1035 11.6394 19.6217 12.1576 20.2611 12.1576H20.8424C21.4817 12.1576 22 11.6394 22 11C22 10.3606 21.4817 9.84235 20.8424 9.84235H20.2611ZM5.26989 18.3672C5.72197 17.9151 5.72197 17.1821 5.26989 16.7301C4.8178 16.2779 4.08483 16.2779 3.63273 16.7301L3.22177 17.141C2.76968 17.5931 2.76968 18.3261 3.22176 18.7782C3.67385 19.2302 4.40682 19.2302 4.85892 18.7782L5.26989 18.3672ZM18.3671 16.7301C17.915 16.2779 17.182 16.2779 16.73 16.7301C16.2779 17.1821 16.2779 17.9151 16.73 18.3672L17.1409 18.7782C17.5931 19.2303 18.326 19.2303 18.7782 18.7782C19.2302 18.3261 19.2302 17.5932 18.7782 17.141L18.3671 16.7301ZM12.1576 20.2611C12.1576 19.6217 11.6394 19.1035 11 19.1035C10.3606 19.1035 9.84235 19.6217 9.84235 20.2611V20.8424C9.84235 21.4817 10.3606 22 11 22C11.6394 22 12.1576 21.4817 12.1576 20.8424V20.2611ZM6.36943 11C6.36943 8.4426 8.4426 6.36943 11 6.36943C13.5573 6.36943 15.6305 8.4426 15.6305 11C15.6305 13.5573 13.5573 15.6305 11 15.6305C8.4426 15.6305 6.36943 13.5573 6.36943 11ZM11 4.05415C7.1639 4.05415 4.05415 7.1639 4.05415 11C4.05415 14.8361 7.1639 17.9458 11 17.9458C14.8361 17.9458 17.9458 14.8361 17.9458 11C17.9458 7.1639 14.8361 4.05415 11 4.05415Z"
                    fill="#F7F7F7"
                  />
                </svg>
              ) : (
            

                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  stroke="white"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M11.1249 0.548798C11.3387 0.917354 11.321 1.3762 11.0791 1.72705C10.3455 2.79152 9.91599 4.08062 9.91599 5.47334C9.91599 9.12428 12.8757 12.084 16.5266 12.084C17.9194 12.084 19.2085 11.6545 20.2729 10.9208C20.6238 10.6791 21.0826 10.6613 21.4512 10.8751C21.8197 11.089 22.0319 11.4962 21.9961 11.9208C21.5191 17.567 16.7867 22 11.0178 22C4.93282 22 0 17.0672 0 10.9822C0 5.21328 4.43301 0.480873 10.0792 0.00392422C10.5038 -0.0319387 10.911 0.180242 11.1249 0.548798ZM8.17985 2.63461C4.70452 3.81573 2.20355 7.10732 2.20355 10.9822C2.20355 15.8502 6.14981 19.7964 11.0178 19.7964C14.8927 19.7964 18.1843 17.2955 19.3654 13.8202C18.4741 14.1232 17.5191 14.2875 16.5266 14.2875C11.6587 14.2875 7.71244 10.3413 7.71244 5.47334C7.71244 4.48086 7.87682 3.52582 8.17985 2.63461Z"
                    fill="#F7F7F7"
                  />
                </svg>
              )}
            </div>
          </div>
          <div className="relative">
            <button
              onClick={handleAddTask}
              className="bg-indigo-500 text-3xl text-white px-4 py-2 rounded-[100%] hover:bg-indigo-600 absolute -bottom-130 -right-25 cursor-pointer"
            >
              {editingId ? "Save" : "+"}
            </button>
          </div>
        
          <ul className="space-y-3 px-25">
            {tasks.length === 0 && !input.trim() ? (
              <div className="flex flex-col items-center justify-center mt-10">
                <img
                  src={Svg}
                  alt="Empty"
                  className="w-[221px] h-[174px] mb-2"
                />
                <p className="font-normal text-xl leading-[100%] capitalize dark:text-white">
                  Empty...
                </p>
              </div>
            ) : (
              tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between border-b border-[#bfc2bf] pb-2"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggle(task.id)}
                      className="w-5 h-5 accent-indigo-500"
                    />
                    <div>
                      <p
                        className={`font-semibold ${
                          task.completed ? "line-through text-gray-400" : ""
                        }`}
                      >
                        {task.text}
                      </p>
                      <small className="text-xs text-gray-500">
                        {task.editedAt
                          ? `Edited: ${task.editedAt}`
                          : `Added: ${task.createdAt}`}
                      </small>
                    </div>
                  </div>

                  <div className="flex gap-2">
                  
                    <button
                      onClick={() => handleEdit(task)}
                      className="text-indigo-500 hover:text-indigo-700"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M8.67272 5.99106L2 12.6637V16H5.33636L12.0091 9.32736M8.67272 5.99106L11.0654 3.59837L11.0669 3.59695C11.3962 3.26759 11.5612 3.10261 11.7514 3.04082C11.9189 2.98639 12.0993 2.98639 12.2669 3.04082C12.4569 3.10257 12.6217 3.26735 12.9506 3.59625L14.4018 5.04738C14.7321 5.37769 14.8973 5.54292 14.9592 5.73337C15.0136 5.90088 15.0136 6.08133 14.9592 6.24885C14.8974 6.43916 14.7324 6.60414 14.4025 6.93398L14.4018 6.93468L12.0091 9.32736M8.67272 5.99106L12.0091 9.32736"
                          stroke="#CDCDCD"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                   
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M3.87414 7.61505C3.80712 6.74386 4.49595 6 5.36971 6H12.63C13.5039 6 14.1927 6.74385 14.1257 7.61505L13.6064 14.365C13.5463 15.1465 12.8946 15.75 12.1108 15.75H5.88894C5.10514 15.75 4.45348 15.1465 4.39336 14.365L3.87414 7.61505Z"
                          stroke="#CDCDCD"
                        />
                        <path
                          d="M14.625 3.75H3.375"
                          stroke="#CDCDCD"
                          strokeLinecap="round"
                        />
                        <path
                          d="M7.5 2.25C7.5 1.83579 7.83577 1.5 8.25 1.5H9.75C10.1642 1.5 10.5 1.83579 10.5 2.25V3.75H7.5V2.25Z"
                          stroke="#CDCDCD"
                        />
                        <path
                          d="M10.5 9V12.75"
                          stroke="#CDCDCD"
                          strokeLinecap="round"
                        />
                        <path
                          d="M7.5 9V12.75"
                          stroke="#CDCDCD"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-xl w-[500px] h-[289px]">
              <h2 className="font-medium text-2xl text-center leading-[100%] uppercase text-black mb-6">
                New Note
              </h2>

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full border border-[#6c63ff] text-black rounded-lg px-3 py-2 mb-6 outline-none"
              />

              <div className="flex justify-between mt-22">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="border border-[#6c63ff] font-medium text-lg leading-[100%] uppercase text-[#6c63ff] px-6 py-2 rounded-lg"
                >
                  CANCEL
                </button>

                <button
                  onClick={() => {
                    handleAddTask();
                    setIsModalOpen(false);
                  }}
                  className="bg-[#6c63ff] font-medium text-lg leading-[100%] uppercase text-white px-6 py-2 rounded-lg"
                >
                  APPLY
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
