import { useState } from 'react';
import './style.css';
import { InputTodo } from './compornent/InputTodo';
import { IncompleteTodo } from './compornent/IncompleteTodo';
import { CompleteTodo } from './compornent/CompleteTodo';

export const App = () => {
  const [todoText, setTodoText] = useState('');
  const [inCompleteTodo, setinCompleteTodo] = useState<string[]>([]);
  const [completeTodo, setCompleteTodo] = useState<string[]>([]);

  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>('');

  const onClickEdit = (index: number) => {
    setEditIndex(index);
    setEditText(inCompleteTodo[index]);
  };

  const onClickSave = () => {
    if (editIndex === null) return;

    const newTodos = [...inCompleteTodo];
    newTodos[editIndex] = editText;

    setinCompleteTodo(newTodos);

    setEditIndex(null);
    setEditText('');
  };

  const onChangeTodoText = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTodoText(event.target.value);
  };

  const onClickAdd = () => {
    if (todoText === '') return;
    const newTodo = [...inCompleteTodo, todoText];
    setinCompleteTodo(newTodo);
    setTodoText('');
  };

  const onClickDelete = (index: number) => {
    const newTodos = [...inCompleteTodo];
    newTodos.splice(index, 1);
    setinCompleteTodo(newTodos);
  };

  const onClickComplete = (index: number) => {
    const newinCompleteTodo = [...inCompleteTodo];
    newinCompleteTodo.splice(index, 1);

    const newCompleteTodo = [...completeTodo, inCompleteTodo[index]];
    setinCompleteTodo(newinCompleteTodo);
    setCompleteTodo(newCompleteTodo);
  };

  const onClickBack = (index: number) => {
    const newCompleteTodo = [...completeTodo];
    newCompleteTodo.splice(index, 1);

    const newinCompleteTodo = [...inCompleteTodo, completeTodo[index]];
    setCompleteTodo(newCompleteTodo);
    setinCompleteTodo(newinCompleteTodo);
  };

  const isMaxLimitIncompleteTodo = inCompleteTodo.length >= 5;

  return (
    <>
      <InputTodo
        todoText={todoText}
        onChange={onChangeTodoText}
        onClick={onClickAdd}
        disabled={isMaxLimitIncompleteTodo}
      />

      {isMaxLimitIncompleteTodo && (
        <p style={{ color: 'red' }}>
          登録できるのは5個まで！ 帰れなくなるよ(；ﾟДﾟ)
        </p>
      )}

      <IncompleteTodo
        todo={inCompleteTodo}
        onClickComplete={onClickComplete}
        onClickDelete={onClickDelete}
        onClickEdit={onClickEdit}
        editIndex={editIndex}
        editText={editText}
        onChangeEditText={(event) => setEditText(event.target.value)}
        onClickSave={onClickSave}
      />
      <CompleteTodo todo={completeTodo} onClickBack={onClickBack} />
    </>
  );
};
