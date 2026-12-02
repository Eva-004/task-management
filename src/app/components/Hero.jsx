"use client"

import {useState} from "react";

export default function Hero({onQuickAdd}){
    const [taskInput,setTaskInput] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!taskInput.trim()) return;
        onQuickAdd?.(taskInput.trim());
        setTaskInput("");
    };

    return(
        <section className="w-full py-16 px-6 bg-slate-50 border-b border-slate-200">
            <div className="max-w-3xl mx-auto text-center space-y-6">
                <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-700 ">
                    Task Management
                </span>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 ">
                    Organize your day, one task at a time
                </h1>

                <p className="text-lg text-slate-600 max-w-xl mx-auto">
                    Capture tasks fast, stay focused on priorities, and keep your workflow
                    clutter-free.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
                >
                    <input
                        type="text"
                        value={taskInput}
                        onChange={(e)=> setTaskInput(e.target.value)}
                        placeholder="What do you need to get done?"
                        className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 "
                    />
                    <button
                        type="submit"
                        className="px-5 py-2.5 cursor-pointer rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition "
                    >
                        Add Task
                    </button>
                </form>
            </div>
        </section>
    );
}