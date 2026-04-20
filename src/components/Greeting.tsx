import { useState, type FC } from "react";

interface Props {
  messages: string[];
}

const Greeting: FC<Props> = ({ messages }) => {
  const randomMessage = () =>
    messages[Math.floor(Math.random() * messages.length)];

  const [greeting, setGreeting] = useState(messages[0]);

  return (
    <div>
      <h3>{greeting}！ 訪問いただきありがとうございます！</h3>
      <button onClick={() => setGreeting(randomMessage())}>新しい挨拶</button>
    </div>
  );
};

export default Greeting;
