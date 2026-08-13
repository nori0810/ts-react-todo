type Props = {
  todo: string[];
  onClickBack: (index: number) => void;
};

export const CompleteTodo = (props: Props) => {
  const { todo, onClickBack } = props;

  return (
    <div className="complete-area">
      <p className="title">達成できたこと</p>
      <ul>
        {todo.map((todoItem, index) => (
          <li key={todoItem}>
            <div className="list-row">
              <p className="todo-item">
                {index + 1}.{todoItem}
              </p>
              <button onClick={() => onClickBack(index)}>戻す</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
