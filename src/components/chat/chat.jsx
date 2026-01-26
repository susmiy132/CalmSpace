import React from "react";

const Chat = () => {
  const users = Array(6).fill(0);

  return (
    <div>
      {/* Title */}
      <h2 className="text-xl font-semibold mb-4">Chats</h2>

      {/* Active Users */}
      <div className="flex gap-4 bg-[#44329E] p-3 rounded-md mb-6">
        {users.map((_, index) => (
          <div
            key={index}
            className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center bg-white"
          >
            <span className="text-sm">👤</span>
          </div>
        ))}
      </div>

      {/* Chat List */}
      <div className="space-y-5">
        {users.map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 cursor-pointer"
          >
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full border flex items-center justify-center">
              👤
            </div>

            {/* Message Preview */}
            <div className="flex-1">
              <div className="h-[1px] bg-gray-400 w-full mb-2" />
              <div className="h-[1px] bg-gray-300 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Chat;
