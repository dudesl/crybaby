import { useState, useRef, useEffect } from "react";
import { chatService } from "../../services/websocket/chatService";
import { Filter } from "bad-words";
import badword from "../../badword";

/**
 * Hook for chat and WebSocket management
 */
export const useChat = () => {
  const [websocketConnection, setWebsocketConnection] = useState(false);
  const [onlineUser, setOnlineUser] = useState(0);
  const [chatData, setChatData] = useState([]);
  const [loadedMessages, setLoadedMessages] = useState([]);
  const [chatValue, setChatValue] = useState("");
  const [userNameValue, setUserNameValue] = useState(() => {
    return localStorage.getItem("username") || "";
  });
  const [KeyChatSession, setKeyChatSession] = useState("");
  const [sendDisable, setSendDisable] = useState(false);
  const [chatDown, setChatDown] = useState(false);
  const [ringMsn, setRingMsn] = useState(false);
  const [allowNoti, setAllowNoti] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [notiOn, setNotiOn] = useState(false);
  const [clearNotiTimeOut, setClearNotiTimeOut] = useState(null);
  const endOfMessagesRef = useRef(null);

  // Initialize chat service callbacks
  useEffect(() => {
    chatService.init({
      onMessageReceived: (data) => {
        setChatData((prevData) => [...prevData, data]);
        setLoadedMessages((prev) => [...prev, data]);
        setAllowNoti(true);
      },
      onOnlineUsersUpdated: (count) => {
        setOnlineUser(count);
      },
      onKeyChatSessionUpdated: (key) => {
        setKeyChatSession(key);
      },
      onRingMsn: (ring) => {
        setRingMsn(ring);
      },
      onConnectionStatusChange: (connected) => {
        setWebsocketConnection(connected);
      },
      onLoadingStatusChange: (loading) => {
        // Handle loading state if needed
      },
    });
  }, []);

  const connectWebSocket = async () => {
    await chatService.connect({
      onOpen: () => {
        getChat();
      },
      onMessage: (data) => {
        if (data.count !== undefined) {
          setOnlineUser(data.count);
        }
        if (data.key) {
          setKeyChatSession(data.key);
        }
        if (data.ring) {
          setRingMsn(true);
        } else if (data.name && data.chat) {
          setChatData((prevData) => [...prevData, data]);
          setLoadedMessages((prev) => [...prev, data]);
          setAllowNoti(true);
        }
      },
      onError: (error) => {
        console.error("WebSocket error:", error);
        setWebsocketConnection(false);
      },
      onClose: () => {
        setWebsocketConnection(false);
      },
    });
  };

  const getChat = async () => {
    setChatData([]);
    try {
      const result = await chatService.getChat();
      if (result.success) {
        setChatDown(false);
        setChatData(result.chat);
        setLoadedMessages(result.loadedMessages);
      } else {
        setChatDown(true);
      }
    } catch (error) {
      setChatDown(true);
      console.error("Error fetching Chat:", error);
    }
  };

  const createChat = async (detectMouse, isTouchDevice, chatBotActive) => {
    const filter = new Filter();
    setSendDisable(true);

    if (chatValue.trim().length === 0) {
      setSendDisable(false);
      return;
    }

    const offendedWords = badword();
    offendedWords.forEach((word) => filter.addWords(word));

    const newChatVal = filter.clean(chatValue);
    const payload = {
      chat: newChatVal,
      key: KeyChatSession,
      mouse: detectMouse,
      touch: isTouchDevice,
      chatBotActive: chatBotActive,
    };

    if (userNameValue.trim().length < 1) {
      payload.name = "Anonymous";
    }

    if (userNameValue.trim().length > 0) {
      const cleanedName = filter.clean(userNameValue);
      payload.name = cleanedName;
    }

    const success = chatService.createChat(payload);
    if (!success) {
      console.error("WebSocket is not initialized.");
    }

    setChatValue("");
    setSendDisable(false);
  };

  const ringMsnOff = () => {
    chatService.send({ ring: true });
  };

  return {
    websocketConnection,
    setWebsocketConnection,
    onlineUser,
    chatData,
    setChatData,
    loadedMessages,
    setLoadedMessages,
    chatValue,
    setChatValue,
    userNameValue,
    setUserNameValue,
    KeyChatSession,
    setKeyChatSession,
    sendDisable,
    setSendDisable,
    chatDown,
    ringMsn,
    setRingMsn,
    allowNoti,
    setAllowNoti,
    newMessage,
    setNewMessage,
    notiOn,
    setNotiOn,
    clearNotiTimeOut,
    setClearNotiTimeOut,
    endOfMessagesRef,
    connectWebSocket,
    getChat,
    createChat,
    ringMsnOff,
  };
};
