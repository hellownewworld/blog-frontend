const generateBtn = document.getElementById('generateBtn');
const resultBox = document.getElementById('result');

generateBtn.addEventListener('click', async () => {
    const keyword = document.getElementById('keyword').value.trim();
    const photosInput = document.getElementById('photos');

    if (!keyword) {
        alert('타겟 키워드를 입력해주세요.');
        return;
    }

    const formData = new FormData();
    formData.append('targetKeyword', keyword);

    const files = Array.from(photosInput.files).slice(0, 10);
    files.forEach((file) => {
        formData.append('photos', file);
    });

    generateBtn.disabled = true;
    generateBtn.innerText = '생성 중입니다...';

    try {
        const response = await fetch('https://blog-backend-n0s8.onrender.com/blog/generate', {
            method: 'POST',
            body: formData,
        });

        const text = await response.text();
        console.log('RAW RESPONSE:', text);

        if (!response.ok) {
            throw new Error(text);
        }

        const data = JSON.parse(text);

        document.getElementById('resultTitle').innerText = data.title || '';
        document.getElementById('resultContent').innerText = data.content || '';
        document.getElementById('resultHashtags').innerText = (data.hashtags || []).join(' ');

        resultBox.style.display = 'block';
    } catch (error) {
        alert('에러가 발생했습니다. 콘솔을 확인해주세요.');
        console.error(error);
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerText = '블로그 생성하기';
    }
});
