class Game {
  constructor(container) {
    this.container = container;
    this.wordElement = container.querySelector('.word');
    this.winsElement = container.querySelector('.status__wins');
    this.lossElement = container.querySelector('.status__loss');

    this.reset();
    this.registerEvents();
  }

  reset() {
    this.setNewWord();
    this.winsElement.textContent = 0;
    this.lossElement.textContent = 0;
  }

  registerEvents() {
    const wordTimer = document.getElementById('word__timer');
    let timer;
    let countdownTimer;

    this.resetTimer = () => {
      clearTimeout(timer);
      clearInterval(countdownTimer);
      this.startTimer(wordTimer);
    };

    this.startTimer = (wordTimer) => {
      const timeout = document.getElementsByClassName('symbol').length;
      wordTimer.textContent = timeout; // Устанавливаем начальное значение таймера
      let timeLeft = timeout;

      countdownTimer = setInterval(() => {
        timeLeft--;
        wordTimer.textContent = timeLeft;

        if (timeLeft <= 0) {
          clearInterval(countdownTimer);
          this.fail();
          this.resetTimer();
        }
      }, 1000);

      timer = setTimeout(() => {
        this.fail();
        this.resetTimer();
      }, timeout * 1000);
    };

    const checkInput = (event) => {
      const trueSymbol = this.currentSymbol.textContent;
      if (trueSymbol.toLowerCase() === event.key.toLowerCase()) {
        if (this.currentSymbol.nextElementSibling === null) {
          this.success();
          this.resetTimer();
        } else {
          this.success();
        }
      } else {
        this.fail();
      }
    };

    this.startTimer(wordTimer);
    document.addEventListener('keydown', checkInput);
  }

  success() {
    if (this.currentSymbol.classList.contains("symbol_current")) {
      this.currentSymbol.classList.remove("symbol_current");
    }
    this.currentSymbol.classList.add('symbol_correct');
    this.currentSymbol = this.currentSymbol.nextElementSibling;

    if (this.currentSymbol !== null) {
      this.currentSymbol.classList.add('symbol_current');
      return;
    }
    if (++this.winsElement.textContent === 10) {
      alert('Победа!');
      this.reset();
    } else {
      this.setNewWord(); // Устанавливаем новое слово
      this.resetTimer(); // Сбрасываем таймер
    }
  }

  fail() {
    if (++this.lossElement.textContent === 5) {
      alert('Вы проиграли!');
      this.reset();
    } else {
      this.setNewWord(); // Устанавливаем новое слово
      this.resetTimer(); // Сбрасываем таймер
    }
  }

  setNewWord() {
    const word = this.getWord();
    this.renderWord(word);
  }

  getWord() {
    const words = [
      'bob',
      'awesome',
      'netology',
      'hello',
      'kitty',
      'rock',
      'youtube',
      'popcorn',
      'cinema',
      'love',
      'javascript'
    ];
    const index = Math.floor(Math.random() * words.length);
    return words[index];
  }

  renderWord(word) {
    const html = [...word]
      .map(
        (s, i) =>
          `<span class="symbol ${i === 0 ? 'symbol_current' : ''}">${s}</span>`
      )
      .join('');
    this.wordElement.innerHTML = html;

    this.currentSymbol = this.wordElement.querySelector('.symbol_current');
  }
}

new Game(document.getElementById('game'));
