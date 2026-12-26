// Kana in context, in the order in which the kanji occur in each headword.
const wordReadings = new Map(Object.entries({
  '判断':'はん だん', '人間の判断':'にん げん はん だん',
  '意思決定':'い し けっ てい', '自動化':'じ どう か',
  '自動化された意思決定':'じ どう か い し けっ てい', '関与':'かん よ',
  '人間の介入':'にん げん かい にゅう', '委任':'い にん', '権限':'けん げん',
  '監督':'かん とく', '権利':'けん り', '法的保障':'ほう てき ほ しょう',
  '個人情報':'こ じん じょう ほう', '個人情報保護法':'こ じん じょう ほう ほ ご ほう',
  '個人データ':'こ じん', '同意':'どう い', '法的効果':'ほう てき こう か',
  '異議':'い ぎ', '再審査':'さい しん さ', '差別':'さ べつ',
  '責任':'せき にん', '民事責任':'みん じ せき にん', '注意義務':'ちゅう い ぎ む',
  '過失':'か しつ', '損害':'そん がい', '因果関係':'いん が かん けい',
  '立証':'りっ しょう', '説明責任':'せつ めい せき にん',
  '人工知能':'じん こう ち のう', 'AIエージェント':'', '自律性':'じ りつ せい',
  '主体':'しゅ たい', '法主体':'ほう しゅ たい', '規範':'き はん',
  '代替':'だい たい', '間柄':'あいだ がら', '無我':'む が'
}));

// Selected dictionary readings. A dot separates the okurigana in kun readings.
const kanjiSounds = Object.fromEntries(`判 ハン,バン わか.る
断 ダン た.つ,ことわ.る
人 ジン,ニン ひと
間 カン,ケン あいだ,ま
意 イ
思 シ おも.う
決 ケツ き.める,き.まる
定 テイ,ジョウ さだ.める,さだ.まる
自 ジ,シ みずか.ら
動 ドウ うご.く,うご.かす
化 カ,ケ ば.ける,ば.かす
関 カン かか.わる,せき
与 ヨ あた.える
介 カイ
入 ニュウ はい.る,い.れる
委 イ ゆだ.ねる
任 ニン まか.せる,まか.す
権 ケン,ゴン
限 ゲン かぎ.る
監 カン
督 トク
利 リ き.く
法 ホウ
的 テキ まと
保 ホ たも.つ
障 ショウ さわ.る
個 コ
情 ジョウ,セイ なさ.け
報 ホウ むく.いる
護 ゴ まも.る
同 ドウ おな.じ
効 コウ き.く
果 カ は.たす,は.てる
異 イ こと
議 ギ
再 サイ,サ ふたた.び
審 シン
査 サ
差 サ さ.す
別 ベツ わか.れる
責 セキ せ.める
民 ミン たみ
事 ジ こと
注 チュウ そそ.ぐ
義 ギ
務 ム つと.める
過 カ す.ぎる,あやま.ち
失 シツ うしな.う
損 ソン そこ.なう
害 ガイ
因 イン よ.る
係 ケイ かかり,かか.る
立 リツ,リュウ た.つ,た.てる
証 ショウ あかし
説 セツ,ゼイ と.く
明 メイ,ミョウ あか.るい,あき.らか
工 コウ,ク
知 チ し.る
能 ノウ
律 リツ,リチ
性 セイ,ショウ
主 シュ,ス ぬし,おも
体 タイ,テイ からだ
規 キ
範 ハン
代 ダイ,タイ か.わる,よ
替 タイ か.える,か.わる
柄 ヘイ がら,え
無 ム,ブ な.い
我 ガ われ,わ`.split('\n').map(line => {
  const [c, on, kun] = line.split(' ');
  return [c, {on:on.split(','), kun:kun ? kun.split(',') : []}];
}));

function segments(t) {
  let index = 0;
  const kana = wordReadings.get(t.jp).split(' ');
  return Array.from(t.jp, c => ({c, kana:kanjiSounds[c] ? kana[index++] : ''}));
}
function annotated(t) {
  return segments(t).map(({c,kana}) => kana ? '<ruby>'+c+'<rt>'+kana+'</rt></ruby>' : c).join('');
}
function asHiragana(s) {
  return s.replaceAll('.', '').replace(/[ァ-ヶ]/g,c=>String.fromCodePoint(c.codePointAt(0)-96));
}

const kanaRows = [
  ['あいうえお','a i u e o'],['かきくけこ','ka ki ku ke ko'],['がぎぐげご','ga gi gu ge go'],
  ['さしすせそ','sa shi su se so'],['ざじずぜぞ','za ji zu ze zo'],
  ['たちつてと','ta chi tsu te to'],['だぢづでど','da ji zu de do'],
  ['なにぬねの','na ni nu ne no'],['はひふへほ','ha hi fu he ho'],['ばびぶべぼ','ba bi bu be bo'],
  ['ぱぴぷぺぽ','pa pi pu pe po'],['まみむめも','ma mi mu me mo'],['やゆよ','ya yu yo'],
  ['らりるれろ','ra ri ru re ro'],['わをん','wa o n']
];
const morae = Object.fromEntries(kanaRows.flatMap(([kana, romaji])=>[...kana].map((c,i)=>[c,romaji.split(' ')[i]])));
function romanizeReading(s) {
  const kana=asHiragana(s);
  const plain=kana.replace(/([きぎしじちにひびぴみり])([ゃゅょ])/g,(_,a,b)=>
    morae[a].replace(/i$/, '')+('しじち'.includes(a)?'':'y')+({'ゃ':'a','ゅ':'u','ょ':'o'}[b])
  ).replace(/[ぁ-ゖ]/g,c=>morae[c]||c);
  return plain.replace(/ou|oo/g,'ō').replace(/uu/g,'ū');
}
function soundKey(kana) {
  return [...asHiragana(kana)].map(c=>c.codePointAt(0).toString(16)).join('-');
}
function listen(kana, label, compact=false) {
  return '<button type="button" class="listen'+(compact?' mini':'')+'" data-sound="'+soundKey(kana)+'" aria-label="'+label+'" title="'+label+'"><span aria-hidden="true">▶</span>'+(compact?'':label)+'</button>';
}
let currentPlayer;
let currentButton;
function stopSound() {
  if(currentPlayer){currentPlayer.pause();currentPlayer.onended=null;currentPlayer.onerror=null;currentPlayer=null;}
  if(currentButton){currentButton.classList.remove('playing');currentButton=null;}
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-sound]');
  if(!button)return;
  stopSound();
  const status=document.getElementById('audioStatus');
  status.textContent='';
  currentButton=button;
  button.classList.add('playing');
  const player=new Audio('audio/'+button.dataset.sound+'.mp3');
  currentPlayer=player;
  function error(){if(currentPlayer===player){stopSound();status.textContent='Nie udało się odtworzyć dźwięku. Sprawdź połączenie i spróbuj ponownie.';}}
  player.onerror=error;
  player.onended=()=>{if(currentPlayer===player)stopSound()};
  player.play().catch(error);
});
