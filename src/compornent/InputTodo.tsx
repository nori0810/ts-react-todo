import { ChangeEvent } from 'react';

const style = {
  backgroundColor: '#561cdd',
  width: '400px',
  padding: '8px',
  margin: '8px',
  borderRadius: '8px',
};

type Props = {
  todoText: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onClick: () => void;
  disabled: boolean;
};

export const InputTodo = (props: Props) => {
  const { todoText, onChange, onClick, disabled } = props;

  return (
    <div style={style}>
      <input
        disabled={disabled}
        placeholder="今日も頑張っていこう～！"
        value={todoText}
        onChange={onChange}
      />
      <button disabled={disabled} onClick={onClick}>
        追加
      </button>
    </div>
  );
};
