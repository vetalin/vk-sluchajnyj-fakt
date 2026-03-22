import { useState, useEffect } from 'react';
import bridge from '@vkontakte/vk-bridge';
import { 
  ConfigProvider, AppRoot, SplitLayout, SplitCol, 
  View, Panel, PanelHeader, Button, Div, Text, Card
} from '@vkontakte/vkui';
import '@vkontakte/vkui/dist/vkui.css';

const FACTS = [
  { emoji: '🧠', category: 'Наука', text: 'Мозг использует 20% всей энергии тела, хотя весит всего 2% от массы тела.' },
  { emoji: '🌍', category: 'Природа', text: 'На Земле существует более 1,5 миллиона видов животных.' },
  { emoji: '🚀', category: 'Космос', text: 'Один день на Венере длится дольше, чем один год на Земле.' },
  { emoji: '🦷', category: 'Тело', text: 'Зуб — единственная часть человеческого тела, которая не может самовосстанавливаться.' },
  { emoji: '🐙', category: 'Животные', text: 'Осьминоги имеют три сердца и голубую кровь.' },
  { emoji: '📚', category: 'История', text: 'Библия — самая переводимая книга в истории.' },
  { emoji: '🍕', category: 'Еда', text: 'Пицца с ананасами — самая популярная в Бразилии.' },
  { emoji: '🎨', category: 'Искусство', text: 'Мона Лиза не имеет бровей — их счистили реставраторы.' },
  { emoji: '⚡', category: 'Техно', text: 'Первый компьютерный вирус был написан в 1986 году и назывался Brain.' },
  { emoji: '🌊', category: 'Природа', text: 'Океан производит более 50% кислорода на планете.' },
  { emoji: '🦋', category: 'Животные', text: 'Бабочки пробуют вкус ногами.' },
  { emoji: '🏔️', category: 'География', text: 'Гора Эверест растёт на 4 мм каждый год.' },
  { emoji: '💤', category: 'Тело', text: 'Человек проводит во сне около 25 лет своей жизни.' },
  { emoji: '🐘', category: 'Животные', text: 'Слоны — единственные животные, которые не умеют прыгать.' },
  { emoji: '🎲', category: 'Интересное', text: 'В колоде 52 карты — столько же недель в году.' },
  { emoji: '🧊', category: 'Природа', text: 'Айсберги на 90% находятся под водой.' },
  { emoji: '👽', category: 'Космос', text: 'На Марсе есть гора Олимп — выше Эвереста в 3 раза.' },
  { emoji: '🦅', category: 'Животные', text: 'Орлы могут разглядеть зайца с расстояния 3 километра.' },
  { emoji: '🌙', category: 'Космос', text: 'На Луне нет атмосферы, поэтому там всегда темно.' },
  { emoji: '🧬', category: 'Наука', text: 'ДНК человека на 60% совпадает с ДНК банана.' },
];

function App() {
  const [view, setView] = useState<'home' | 'result'>('home');
  const [fact, setFact] = useState<typeof FACTS[0] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [scheme, setScheme] = useState<'light'|'dark'>('light');

  useEffect(() => {
    bridge.send('VKWebAppInit');
    bridge.subscribe((e) => {
      if (e.detail.type === 'VKWebAppUpdateConfig') {
        const s = e.detail.data?.scheme;
        setScheme(s === 'space_gray' || s === 'vkcom_dark' ? 'dark' : 'light');
      }
    });
  }, []);

  const getRandomFact = () => {
    const idx = Math.floor(Math.random() * FACTS.length);
    return FACTS[idx];
  };

  const handleGetFact = () => {
    setIsLoading(true);
    setTimeout(() => {
      setFact(getRandomFact());
      setView('result');
      setIsLoading(false);
    }, 800);
  };

  const handleShare = async () => {
    if (!fact) return;
    const text = `🤓 ${fact.category}: ${fact.text}`;
    try {
      await bridge.send('VKWebAppShowWallPostBox', { message: text });
    } catch {}
  };

  return (
    <ConfigProvider colorScheme={scheme}>
      <AppRoot>
        <SplitLayout>
          <SplitCol>
            <View activePanel={view}>
              <Panel id="home">
                <PanelHeader>Случайный факт</PanelHeader>
                <Div style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <Text style={{ fontSize: '80px', display: 'block', marginBottom: '20px' }}>🤓</Text>
                  <Text style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>Случайный факт</Text>
                  <Text style={{ color: '#666', marginBottom: '32px' }}>Узнай интересный факт!</Text>
                  <Button size="l" onClick={handleGetFact} disabled={isLoading}>
                    {isLoading ? 'Загружаем...' : 'Узнать факт'}
                  </Button>
                </Div>
              </Panel>

              <Panel id="result">
                <PanelHeader>Факт</PanelHeader>
                <Div style={{ padding: '20px' }}>
                  <Card style={{ padding: '20px', marginBottom: '20px', background: scheme === 'dark' ? '#1a1a1a' : '#fff' }}>
                    <Text style={{ fontSize: '14px', color: '#5181B8', marginBottom: '8px' }}>{fact?.category} {fact?.emoji}</Text>
                    <Text style={{ fontSize: '16px', lineHeight: '1.5' }}>{fact?.text}</Text>
                  </Card>
                  <Button size="l" onClick={handleShare} style={{ marginBottom: '12px' }}>Поделиться</Button>
                  <br />
                  <Button onClick={handleGetFact}>Ещё факт</Button>
                </Div>
              </Panel>
            </View>
          </SplitCol>
        </SplitLayout>
      </AppRoot>
    </ConfigProvider>
  );
}

export default App;
