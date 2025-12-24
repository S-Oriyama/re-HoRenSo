document.getElementById('sendButton').addEventListener('click', async () => {
  const userInput = document.getElementById('messageInput').value.trim();
  const chatContainer = document.getElementById('chatContainer');
  const loading = document.getElementById('loading');
  const apiUrl = `${BACKEND_API_URL}/api/generate`;

  if (!userInput) return;

  // ユーザーのメッセージを表示
  const userMessage = document.createElement('div');
  userMessage.className = 'chat-message user';
  userMessage.innerText = userInput;
  chatContainer.appendChild(userMessage);

  // スクロールを一番下に
  chatContainer.scrollTop = chatContainer.scrollHeight;

  // ローディング表示
  loading.style.display = 'block';

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        user_input: userInput,
        additional_info: ""
      })
    });

    const data = await response.json();

    // AIの応答を表示
    const aiMessage = document.createElement('div');
    aiMessage.className = 'chat-message ai';
    aiMessage.innerText = data.generated_text || "応答がありませんでした。";
    chatContainer.appendChild(aiMessage);

    // スクロールを一番下に
    chatContainer.scrollTop = chatContainer.scrollHeight;

    // 入力欄をクリア
    document.getElementById('messageInput').value = "";
  } catch (error) {
    console.error("通信エラー:", error);
    const errorMessage = document.createElement('div');
    errorMessage.className = 'chat-message error';
    errorMessage.innerText = "通信エラーが発生しました。";
    chatContainer.appendChild(errorMessage);
  } finally {
    loading.style.display = 'none';
  }
});