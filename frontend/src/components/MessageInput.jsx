import React, { useState, useRef } from "react";
import { useChatStore } from "../store/useChatStore";
import { Image, Plus, Send, X } from "lucide-react";
import toast from "react-hot-toast";

const MessageInput = () => {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const [isFocused, setIsFocused] = useState(false);

  const { sendMessage } = useChatStore();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;
    try {
      await sendMessage({
        text: text.trim(),
        image: imagePreview,
      });

      setText("");
      setImagePreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.log("Failed to send message:", error);
    }
  };

  return (
    <div className="px-4 pt-4 pb-5 w-full">
      {imagePreview && (
        <div className="mb-3 flex items-center gap-2">
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-20 h-20 object-cover rounded-lg border border-zinc-700"
            />
            <button
              onClick={removeImage}
              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-base-300
              flex items-center justify-center cursor-pointer"
              type="button"
            >
              <X className="size-3" />
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSendMessage} className="flex items-center gap-2">
        <div
          className={`flex-1 flex gap-2 items-center bg-[#242527] rounded-full px-4 transition-all duration-200 ${
            isFocused
              ? "outline-1 outline-green-500/50"
              : "outline-1 outline-transparent"
          }`}
        >
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImageChange}
          />

          <button
            type="button"
            className={`hidden sm:flex btn btn-circle bg-transparent border-none shadow-none ${
              imagePreview ? "text-emerald-500" : "text-white"
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            <Plus size={25} />
          </button>

          <input
            type="text"
            className="w-full py-4 input-sm sm:input-md bg-transparent border-none outline-none focus:outline-none focus:ring-0 placeholder:text-lg placeholder:text-zinc-500"
            placeholder="Type a message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />

          <button
            type="submit"
            disabled={!text.trim() && !imagePreview}
            className={`bg-transparent-500 p-3 ${
              !text.trim() && !imagePreview ? "text-zinc-500" : "text-white"
            }`}
          >
            <Send size={22} className="bg-transparent" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default MessageInput;
