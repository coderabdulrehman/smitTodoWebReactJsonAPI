import React, { memo, useState } from 'react';

interface TaskBoxProps {
    description: string;
    completed: boolean;
    handleCompleted: () => void;
    deleteTask: () => void;
    saveEdit: (newTitle: string) => void;
}

const TaskBox: React.FC<TaskBoxProps> = ({ description, completed, handleCompleted, deleteTask, saveEdit }) => {
    const [editTask, setEditTask] = useState(false);
    const [newTitle, setNewTitle] = useState(description);

    const statusText = completed ? 'Completed' : '';
    const completionButtonText = completed ? 'Uncomplete' : 'Complete';
    const completionButtonClass = completed ? 'uncomplete' : 'complete';

    return (
        <div className={`task-box ${completed ? 'completed-box' : ''}`}>
            <div className="task-header">
                <div className="title-wrap">
                    {statusText && <span className="status">{statusText}</span>}
                    {editTask ? (
                        <input
                            type="text"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                        />
                    ) : (
                        <h3 className={completed ? 'completed-text' : ''}>{description}</h3>
                    )}
                </div>
                <div className="buttons">
                    <button onClick={() => setEditTask(!editTask)}>
                        {editTask ? 'Cancel' : 'Edit'}
                    </button>
                    {editTask && (
                        <button
                            className="save"
                            onClick={() => {
                                saveEdit(newTitle);
                                setEditTask(false);
                            }}
                        >
                            Save
                        </button>
                    )}
                    <button className={completionButtonClass} onClick={handleCompleted}>
                        {completionButtonText}
                    </button>
                    <button className="delete" onClick={deleteTask}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default memo(TaskBox);