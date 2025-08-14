
import React from 'react';
import { UserRole } from '../types';
import { MOCK_CHAT_HISTORY } from '../constants';
import { PaperAirplaneIcon } from './icons/Icons';

interface ChatProps {
  role: UserRole;
}

const Chat: React.FC<ChatProps> = ({ role }) => {
  return (
    <div className="animate-slide-in-up">
      <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-brand-dark">Chat</h1>
            <p className="text-gray-500">Communicate with staff and peers.</p>
          </div>
           <div className="flex items-center space-x-2 text-sm text-gray-500">
             <img src="https://ssl.gstatic.com/dynamite/images/chat/logo_2x.png" alt="Google Chat" className="h-6" />
             <span>Powered by Google Chat</span>
          </div>
      </div>

      <div className="flex h-[65vh] bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Contacts List */}
        <div className="w-1/3 border-r border-gray-200 bg-gray-50">
          <div className="p-4 border-b border-gray-200">
            <input type="text" placeholder="Search contacts..." className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary" />
          </div>
          <ul>
            <li className="p-4 border-b border-gray-200 flex items-center space-x-3 bg-indigo-100 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">TD</div>
              <div>
                <p className="font-semibold text-gray-800">Mr. Davison</p>
                <p className="text-xs text-green-600">Online</p>
              </div>
            </li>
            <li className="p-4 border-b border-gray-200 flex items-center space-x-3 hover:bg-gray-100 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold">AO</div>
              <div>
                <p className="font-semibold text-gray-800">Admin Office</p>
                <p className="text-xs text-gray-500">Offline</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Chat Window */}
        <div className="w-2/3 flex flex-col">
          <div className="p-4 border-b border-gray-200 flex items-center space-x-3">
             <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">TD</div>
             <p className="font-semibold text-gray-800">Mr. Davison</p>
          </div>
          <div className="flex-1 p-6 space-y-4 overflow-y-auto bg-gray-50">
            {MOCK_CHAT_HISTORY.map(msg => (
                <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}>
                   {msg.sender !== 'You' && <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">TD</div>}
                   <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${msg.sender === 'You' ? 'bg-brand-primary text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                        <p className="text-sm">{msg.text}</p>
                        <p className={`text-xs mt-1 ${msg.sender === 'You' ? 'text-indigo-200' : 'text-gray-500'}`}>{msg.timestamp}</p>
                   </div>
                </div>
            ))}
          </div>
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <input type="text" placeholder="Type your message..." className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary" />
              <button className="bg-brand-primary text-white rounded-full p-3 hover:bg-indigo-700 transition-colors">
                <PaperAirplaneIcon className="w-5 h-5 transform rotate-45" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
