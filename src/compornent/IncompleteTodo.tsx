import { useRef, useEffect } from 'react';

type Props = {
  todo: string[];
  onClickComplete: (index: number) => void;
  onClickDelete: (index: number) => void;
  onClickEdit: (index: number) => void;
  editIndex: number | null;
  editText: string;
  onChangeEditText: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClickSave: () => void;
};

export const IncompleteTodo: React.FC<Props> = (props) => {
  const {
    todo,
    onClickComplete,
    onClickDelete,
    onClickEdit,
    editIndex,
    editText,
    onChangeEditText,
    onClickSave,
  } = props;

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editIndex !== null) {
      inputRef.current?.focus();
    }
  }, [editIndex]);

  return (
    <div className="incomplete-area">
      <p className="title">今日やること</p>
      <ul>
        {todo.map((todoItem, index) => (
          <li key={todoItem}>
            <div className="list-row">
              {editIndex === index ? (
                <>
                  <input
                    ref={inputRef}
                    value={editText}
                    onChange={onChangeEditText}
                  />

                  <button onClick={onClickSave}>保存</button>
                </>
              ) : (
                <>
                  <p className="todo-item">
                    {index + 1}.{todoItem}
                  </p>

                  <button onClick={() => onClickComplete(index)}>達成</button>

                  <button onClick={() => onClickDelete(index)}>削除</button>

                  <button onClick={() => onClickEdit(index)}>編集</button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
