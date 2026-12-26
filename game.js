export const BANK = {
  title: 'Ограбление банка',
  rounds: ['Вход в банк', 'Хранилище', 'Побег'],
  gas: [
    ['Вежливо взять талончик', 'Притвориться курьером', 'Пролезть через окно туалета', 'Въехать на самокате', 'Войти с криком «Сюрприз!»'],
    ['Взять мелочь с пола', 'Открыть одну ячейку', 'Набить рюкзак', 'Катить тележку золота', 'Унести весь сейф'],
    ['Уйти пешком', 'Поймать такси', 'Угнать фургон мороженого', 'Уплыть на надувном матрасе', 'Дать интервью и уехать'],
  ],
  brake: [
    ['Надеть очки', 'Накладные усы', 'Отвлечь охрану котом', 'Выключить камеры', 'Заранее стать охранником'],
    ['Постоять на шухере', 'Надеть перчатки', 'Заклинить дверь стулом', 'Отключить сигнализацию', 'Вырубить свет во всём районе'],
    ['Помахать на прощание', 'Сменить куртку', 'Рассыпать купюры для толпы', 'Три машины-двойника', 'Переехать в другую страну'],
  ],
};

export const newGame = content => ({ content, round: 0, loot: 0, alarm: 0, battery: 12, moves: [null, null], result: null, over: false });
export const gasPlayer = g => g.round % 2;

export function resolve(g) {
  const gp = gasPlayer(g), gas = g.moves[gp], brake = g.moves[1 - gp];
  const danger = Math.min(5, Math.max(1, gas + Math.floor(Math.random() * 3) - 1));
  const ok = brake >= danger, extra = ok && brake - danger >= 2;
  const cost = Math.max(gas, brake), debt = Math.max(0, cost - g.battery);
  const gain = Math.round(gas * 10000 * (ok ? 1 : 0.5) * (extra ? 0.75 : 1) * Math.max(0, 1 - 0.2 * debt));
  g.battery = Math.max(0, g.battery - cost);
  g.loot += gain;
  if (!ok) g.alarm++;
  g.over = g.alarm >= 2 || g.round === 2;
  if (g.alarm >= 2) g.loot = Math.round(g.loot * 0.1);
  g.result = { gas, brake, danger, ok, extra, gain, debt,
    text: !ok ? 'План был отличный ровно до первой секунды.' : extra ? 'Всё чисто, но на страховку ушло больше, чем на дело.' : 'Сработали так, будто репетировали.' };
  return g;
}

export function nextRound(g) {
  if (g.over || !g.result) return g;
  g.round++; g.moves = [null, null]; g.result = null;
  return g;
}
