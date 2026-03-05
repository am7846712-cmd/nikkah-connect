export const MOCK_USERS = {
    '1': { id: '1', name: 'Fatima', avatar: null, status: 'Online' },
    '101': { id: '101', name: 'Umemah', avatar: null, status: 'Online' },
};

export const MOCK_CONVERSATIONS = [
    { id: '1', userId: '1', lastMessage: 'Assalamualaikum!', time: '10:30 AM', unread: 2 },
];

export const MOCK_MESSAGES = {
    '1': [
        { id: 1, text: 'Assalamualaikum!', sender: 'them', time: '10:30 AM' },
        { id: 2, text: 'Wa alaikum assalam, how are you?', sender: 'me', time: '10:32 AM' },
        { id: 3, text: 'I am doing well, Alhamdulillah. I wanted to ask about your family requirements.', sender: 'them', time: '10:33 AM' },
    ],
};
