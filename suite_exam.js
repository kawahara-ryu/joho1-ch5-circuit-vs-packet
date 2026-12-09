/**
 * 共通テスト実戦演習 ＆ LegoSuite 全マシマシ統合モジュール
 * 対象: （5章体験型）回線交換vsパケット交換
 */
(function initCh5PacketSuite() {
    if (typeof LegoSuite === 'undefined') return;

    const sound = (typeof LegoSoundEngine !== 'undefined') ? new LegoSoundEngine() : null;
    const APP_ID = 'ch5-packet';
    const PASSCODE = '小包に分けたら長電話マダムも怖くない';

    let suiteScore = 0;
    const syncStampIfReady = () => {
        if (typeof LegoUI !== 'undefined' && LegoUI.recordStamp) {
            LegoUI.recordStamp(APP_ID, {
                title: '回線交換vsパケット交換',
                chapter: 5,
                charName: '小包通信ねこ＆長電話マダム猫',
                bestScore: Math.max(1800, suiteScore),
                rank: suiteScore >= 2400 ? 'SSS' : 'AAA',
                passcode: PASSCODE
            });
        }
    };

    const suite = LegoSuite.create({
        appId: APP_ID,
        appTitle: '回線交換vsパケット交換',
        chapter: 5,
        unitTitle: '回線交換・パケット交換・TCP/UDP ＆ 小規模LAN構成',
        charName: '小包通信ねこ',
        mascotSrc: './operator_cat.png',
        mascotQuote: 'データを小包(パケット)に分ければ回線をみんなで共有してう回もできるニャ！',
        passcode: PASSCODE,
        sound,
        getScore: () => suiteScore,
        addScore: (pts) => {
            suiteScore += pts;
            if (suiteScore >= 1200) syncStampIfReady();
        },
        onMiss: () => {},
        jobLadder: [
            { minScore: 0, title: '交換台見習いねこ' },
            { minScore: 1000, title: 'パケット仕分け主任' },
            { minScore: 2200, title: 'ルータ経路設計課長' },
            { minScore: 3400, title: '伝説のネットワーク局長' }
        ],
        cramFormulas: [
            { head: '回線交換 vs パケット交換', body: '回線交換＝1対1で回線占有 ／ パケット交換＝データ分割＋ヘッダ付与で回線共有＆う回OK！' },
            { head: 'TCP vs UDP の使い分け', body: 'TCP＝順序復元＋欠損再送で信頼性重視(Web/メール) ／ UDP＝再送なしで速度重視(通話/動画)' },
            { head: 'LANの3大接続機器', body: 'ハブ＝有線LAN分岐 ／ アクセスポイント＝無線Wi-Fi接続 ／ ルータ＝異なるLAN間の中継＆経路選択' },
            { head: 'プロトコル4階層イメージ', body: 'HTTP(Web閲覧) / TCP(信頼性分割) / IP(宛先届け) / Ethernet・Wi-Fi(物理伝送)' }
        ],
        diagnoseMistake: (q) => {
            if (['ア', 'イ', 'ウ'].includes(q.label)) {
                return { id: 'pkt_vs_cir', name: '回線占有⇔共有あべこべ症', tip: '2026追試の定番罠！パケット交換は「分割して回線を共有」する方式（占有しない）！' };
            }
            if (['エ', 'オ'].includes(q.label)) {
                return { id: 'tcp_udp', name: 'TCP⇔UDP用途ごっちゃ病', tip: '欠損を再送して正確さ優先＝TCP、多少の欠けよりリアルタイム速度優先＝UDP！' };
            }
            return { id: 'lan_dev', name: 'ルータ・ハブ・AP役割混同症', tip: '有線分岐＝ハブ、無線Wi-Fi＝アクセスポイント、別ネットワークへの経路決定＝ルータ！' };
        },
        problemSets: [
            {
                shortName: '類題1（基本）：回線交換 vs パケット交換 ＆ TCP/UDP（2026追試型）',
                badge: '交換方式比較SVG・パケット構造＆TCP/UDP比較表（全7空欄）',
                rescueSteps: [
                    { head: 'STEP 1：2026追試の鉄板罠', body: '「パケット交換＝回線を占有する」は真っ赤なウソ！<b>複数人で回線を共有</b>できるのが強み！' },
                    { head: 'STEP 2：ヘッダの中身', body: '各パケット先頭の<b>ヘッダ</b>に宛先IPや通し番号が入るため、順番が前後しても元通り復元できる！' },
                    { head: 'STEP 3：TCP と UDP', body: '欠損を検知して再送＝<b>TCP</b>（Web/ファイル）、再送を省いて低遅延＝<b>UDP</b>（ライブ配信/音声通話）！' }
                ],
                passageHtml: `
                    <p class="ls-passage-text">
                        ネットワークの通信方式には大きく2種類ある。<strong>図1</strong>上のように通信開始から終了まで1本の回線を1組で独占する方式を <span class="ls-blank-chip" id="ls-chip-0">ア</span> 方式という。一方、インターネットで採用されている方式は、データを小さな塊に分割して送信する <span class="ls-blank-chip" id="ls-chip-1">イ</span> 方式であり、無音時間にも他の利用者が回線を <span class="ls-blank-chip" id="ls-chip-2">ウ</span> できるため伝送効率が高い。
                    </p>

                    <div class="ls-figure-box">
                        <div class="ls-figure-title">📦 図1：回線交換 vs パケット交換の比較 ＆ 表1：TCP と UDP の比較</div>
                        <div class="ls-img-figure">
                            <img src="./operator_cat.png" alt="小包通信ねこ" class="ls-img-thumb">
                            <svg class="ls-svg-light" viewBox="0 0 350 112" style="flex:1;min-width:220px;" aria-label="回線交換とパケット交換比較図">
                                <text x="8" y="16" font-size="9.5" font-weight="800" fill="#dc2626">■［ア］方式（1本の回線を占有！）</text>
                                <rect x="8" y="22" width="334" height="20" rx="4" fill="#fee2e2" stroke="#dc2626"/>
                                <text x="175" y="35" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">マダム猫A ━━ 無言お茶タイムも占有中（他者は待機!） ━━ 相手A</text>
                                <text x="8" y="60" font-size="9.5" font-weight="800" fill="#047857">■［イ］方式（分割＋［エ］付与で回線を［ウ］！）</text>
                                <rect x="8" y="66" width="84" height="22" rx="4" fill="#dbeafe" stroke="#2563eb"/>
                                <text x="50" y="80" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">[宛先/#1] A1</text>
                                <rect x="98" y="66" width="84" height="22" rx="4" fill="#fef3c7" stroke="#d97706"/>
                                <text x="140" y="80" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">[宛先/#1] B1</text>
                                <rect x="188" y="66" width="84" height="22" rx="4" fill="#dbeafe" stroke="#2563eb"/>
                                <text x="230" y="80" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">[宛先/#2] A2</text>
                                <rect x="278" y="66" width="64" height="22" rx="4" fill="#dcfce7" stroke="#16a34a"/>
                                <text x="310" y="80" text-anchor="middle" font-size="8.5" font-weight="800" fill="#14532d">別経路う回OK</text>
                                <text x="175" y="104" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">※先頭の制御情報［エ］に「宛先IP・送信元IP・通し番号」が入る！</text>
                            </svg>
                        </div>
                        <table class="ls-table" style="margin-top:8px;">
                            <thead><tr><th>プロトコル</th><th>欠損時の再送・順序復元</th><th>特徴と主な用途</th></tr></thead>
                            <tbody>
                                <tr><td class="hl-blank">［オ］</td><td>あり（届かなければ再送要求）</td><td>信頼性重視（Web閲覧・メール・ファイル転送）</td></tr>
                                <tr><td class="hl-blank">［カ］</td><td>なし（送りっぱなしで軽量）</td><td>リアルタイム性・速度重視（音声通話・ライブ配信）</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <p class="ls-passage-text">
                        分割された各データの先頭には、宛先アドレスや通し番号などを記した制御情報である <span class="ls-blank-chip" id="ls-chip-3">エ</span> が付加される。また、通信経路上で一部のパケットが失われた際に再送要求を行い、到着順が前後しても元の順序へ正確に復元するプロトコルは<strong>表1</strong>の <span class="ls-blank-chip" id="ls-chip-4">オ</span> である。一方、再送を行わず低遅延を優先するプロトコルは <span class="ls-blank-chip" id="ls-chip-5">カ</span> であり、パケット交換網では一部経路が断線しても <span class="ls-blank-chip" id="ls-chip-6">キ</span> ことで通信を継続しやすい。
                    </p>
                `,
                blanks: [
                    { label: 'ア', title: '空欄［ア］：通信終了まで2点間の物理回線を独占する従来方式（図1上）', opts: ['回線交換', 'パケット交換', '無線交換', '階層交換'], ans: 0, hint: '固定電話（黒電話）のように回線を専用でつなぎっぱなしにする方式！', exp: '通信中ずっと回線を占有する方式を<strong>回線交換</strong>方式といいます。' },
                    { label: 'イ', title: '空欄［イ］：データを小さく分割して送るインターネット標準方式（図1下）', opts: ['パケット交換', '回線交換', '単信交換', 'アナログ交換'], ans: 0, hint: '小包（Packet）に分割してバケツリレーのように送る方式！', exp: 'データを小包に分割して伝送する方式を<strong>パケット交換</strong>方式といいます。' },
                    { label: 'ウ', title: '空欄［ウ］：パケット交換方式が複数の通信で1本の回線を使う方法', opts: ['共有', '占有', '遮断', '消去'], ans: 0, hint: '2026追試の頻出ポイント！「占有」ではなくみんなで交互に分け合うよ！', exp: 'パケット交換方式では1本の回線を複数通信で<strong>共有</strong>するため効率が高まります。' },
                    { label: 'エ', title: '空欄［エ］：パケット先頭に付与される宛先・通し番号などの制御情報（図1）', opts: ['ヘッダ', 'ペイロード', 'クッキー', 'フッタ'], ans: 0, hint: '小包の頭（Head）に貼る「荷札」に相当する部分！（中身はペイロード）', exp: '宛先IPや通し番号などの制御情報を格納する先頭部分を<strong>ヘッダ</strong>といいます。' },
                    { label: 'オ', title: '空欄［オ］：欠損データの再送と順序復元を担う信頼性重視プロトコル（表1）', opts: ['TCP', 'UDP', 'DNS', 'SMTP'], ans: 0, hint: '2026追試でも出題！TCP/IP の「確実・正確」担当！', exp: '欠損時の再送制御と順序復元を備え高い信頼性を保つのは <strong>TCP</strong> です。' },
                    { label: 'カ', title: '空欄［カ］：再送を省いて速度・リアルタイム性を重視するプロトコル（表1）', opts: ['UDP', 'TCP', 'HTTP', 'ARP'], ans: 0, hint: 'ライブ配信やオンライン通話で遅延を防ぐ軽量プロトコル！', exp: '確認応答や再送を行わず高速伝送するプロトコルが <strong>UDP</strong> です。' },
                    { label: 'キ', title: '空欄［キ］：パケット交換網で一部経路に障害が起きたときの強み', opts: ['別経路へう回して転送する', '全データを送信前に暗号消去する', '回線を1名で永久に占有する', 'パケットをすべて1個に結合する'], ans: 0, hint: '図1の右下！途中の道が切れてもルータが別ルートを選べる！', exp: '障害箇所を避けて<strong>別経路へう回して転送する</strong>（耐障害性が高い）のが大きな利点です。' }
                ]
            },
            {
                shortName: '類題2（応用）：小規模LANの接続機器 ＆ プロトコル階層（2025模試型）',
                badge: '小規模LAN配線構成図SVG・プロトコル役割表（全6空欄）',
                rescueSteps: [
                    { head: 'STEP 1：LAN機器3種を見分ける', body: '有線PC分岐＝<b>ハブ(スイッチ)</b>、無線スマホ接続＝<b>アクセスポイント</b>、WAN(ネット)接続＝<b>ルータ</b>！' },
                    { head: 'STEP 2：屋外断線時の挙動', body: 'ルータ〜WAN間が切れても、LAN内のPCとプリンタは<b>ハブ経由で印刷できる</b>！' },
                    { head: 'STEP 3：プロトコルの役割分担', body: 'Web閲覧＝<b>HTTP/HTTPS</b>、宛先届け＝<b>IP</b>、信頼性分割＝<b>TCP</b>！' }
                ],
                passageHtml: `
                    <p class="ls-passage-text">
                        <strong>図1</strong>は、ねこ村オフィスの小規模LANの構成図である。オフィス内の複数のPCやプリンタをLANケーブル（有線）で集約する機器①は <span class="ls-blank-chip" id="ls-chip-0">ア</span> であり、タブレットやスマホをWi-Fi（無線）でLANへ接続する機器②は <span class="ls-blank-chip" id="ls-chip-1">イ</span> である。また、社内LANと外部インターネット（WAN）の境界に置かれ、パケットの転送経路を決定する機器③は <span class="ls-blank-chip" id="ls-chip-2">ウ</span> である。
                    </p>

                    <div class="ls-figure-box">
                        <div class="ls-figure-title">🌐 図1：小規模LAN配線構成図 ＆ 表1：主要プロトコルと役割</div>
                        <div class="ls-fig-grid2">
                            <div class="ls-fig-sub">
                                <div class="ls-fig-cap">図1：オフィスLAN ⇄ 外部WAN</div>
                                <svg class="ls-svg-light" viewBox="0 0 265 130" aria-label="小規模LAN構成図">
                                    <rect x="6" y="8" width="166" height="114" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-dasharray="4 3"/>
                                    <text x="14" y="21" font-size="9" font-weight="800" fill="#0369a1">社内LAN</text>
                                    <rect x="14" y="30" width="46" height="22" rx="4" fill="#dbeafe" stroke="#2563eb"/><text x="37" y="44" text-anchor="middle" font-size="8.5" font-weight="800" fill="#1e3a8a">PC・🖨️</text>
                                    <rect x="14" y="84" width="46" height="22" rx="4" fill="#fce7f3" stroke="#db2777"/><text x="37" y="98" text-anchor="middle" font-size="8.5" font-weight="800" fill="#9d174d">📱Wi-Fi</text>
                                    <rect x="86" y="30" width="76" height="26" rx="5" fill="#fef3c7" stroke="#d97706"/><text x="124" y="46" text-anchor="middle" font-size="8.5" font-weight="800" fill="#92400e">①［ア］(有線)</text>
                                    <rect x="86" y="82" width="76" height="26" rx="5" fill="#fae8ff" stroke="#a21caf"/><text x="124" y="98" text-anchor="middle" font-size="8.5" font-weight="800" fill="#701a75">②［イ］(無線)</text>
                                    <line x1="60" y1="41" x2="86" y2="41" stroke="#334155" stroke-width="1.8"/>
                                    <line x1="60" y1="95" x2="86" y2="95" stroke="#a21caf" stroke-width="1.6" stroke-dasharray="3 2"/>
                                    <line x1="124" y1="56" x2="124" y2="82" stroke="#334155" stroke-width="1.8"/>
                                    <rect x="184" y="42" width="74" height="32" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><text x="221" y="56" text-anchor="middle" font-size="8.5" font-weight="800" fill="#14532d">③［ウ］</text><text x="221" y="68" text-anchor="middle" font-size="7.5" font-weight="700" fill="#166534">(経路決定)</text>
                                    <line x1="162" y1="44" x2="184" y2="54" stroke="#16a34a" stroke-width="2"/>
                                    <text x="221" y="100" text-anchor="middle" font-size="9" font-weight="800" fill="#dc2626">↕ ⚡外部WAN</text>
                                    <line x1="221" y1="74" x2="221" y2="88" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
                                </svg>
                            </div>
                            <div class="ls-fig-sub">
                                <div class="ls-fig-cap">表1：通信の約束事（［エ］）一覧</div>
                                <table class="ls-table">
                                    <thead><tr><th>名称</th><th>主な役割</th></tr></thead>
                                    <tbody>
                                        <tr><td class="hl-blank">［オ］</td><td>Webブラウザ⇄サーバ間のデータ送受信</td></tr>
                                        <tr><td>TCP</td><td>データ分割・順序復元・欠損再送</td></tr>
                                        <tr><td>IP</td><td>宛先IPアドレスへパケットを届ける</td></tr>
                                        <tr><td>SMTP/POP</td><td>電子メールの送信 / 受信</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <p class="ls-passage-text">
                        機器やOSが異なるコンピュータどうしが正しく通信するために定められた共通の規約を <span class="ls-blank-chip" id="ls-chip-3">エ</span> という。<strong>表1</strong>のとおり、WebブラウザとWebサーバの間でHTMLや画像を送受信する規約は <span class="ls-blank-chip" id="ls-chip-4">オ</span> である。なお、図1で外部WANへつながる屋外回線（⚡箇所）が落雷で断線した場合、社内PCから <span class="ls-blank-chip" id="ls-chip-5">カ</span> ことができる。
                    </p>
                `,
                blanks: [
                    { label: 'ア', title: '空欄［ア］：LAN内の複数機器を有線LANケーブルで分岐・集約する機器①（図1）', opts: ['ハブ（スイッチ）', 'ルータ', 'アクセスポイント', 'DNSサーバ'], ans: 0, hint: '電源タップのように有線LANポートを増やして中継する機器！', exp: '複数の有線LAN機器を接続・集約する機器が<strong>ハブ（スイッチングハブ）</strong>です。' },
                    { label: 'イ', title: '空欄［イ］：スマホやタブレットを無線(Wi-Fi)でLANへ接続する機器②（図1）', opts: ['アクセスポイント', 'ハブ', 'ファイアウォール', 'プロキシ'], ans: 0, hint: '2025共テ模試でも出題！無線LAN電波の基地局になる機器！', exp: '無線(Wi-Fi)端末を有線LAN側へ橋渡しする機器が<strong>アクセスポイント</strong>です。' },
                    { label: 'ウ', title: '空欄［ウ］：異なるネットワーク(LAN⇄WAN)を接続しパケットの経路を決定する機器③（図1）', opts: ['ルータ', 'ハブ', 'モデム', 'リピータ'], ans: 0, hint: '英語の Route（経路）を決めるルーティング担当機器！', exp: '異なるネットワーク間を結び最適な転送経路を決定する機器が<strong>ルータ</strong>です。' },
                    { label: 'エ', title: '空欄［エ］：異機種間で正しく通信を行うための共通の約束事・規約', opts: ['プロトコル', 'アルゴリズム', 'アーカイブ', 'メタデータ'], ans: 0, hint: 'TCP/IP や HTTP の「P」にあたる通信規約の総称！', exp: '通信手順やデータ形式の取り決めを<strong>プロトコル</strong>といいます。' },
                    { label: 'オ', title: '空欄［オ］：WebブラウザとWebサーバ間でデータをやり取りするプロトコル（表1）', opts: ['HTTP', 'IP', 'UDP', 'ARP'], ans: 0, hint: 'WebページのURL先頭（http:// や https://）に付く規約！', exp: 'Webの送受信を担うプロトコルは <strong>HTTP</strong>（暗号化版はHTTPS）です。' },
                    { label: 'カ', title: '空欄［カ］：図1の外部WAN回線(⚡)が断線した状態でも引き続き実行できること', opts: ['社内LANのプリンタで印刷する', '外部のWebサイトを新規閲覧する', '遠方の友人へインターネットメールを送る', '外部クラウドへ新規バックアップする'], ans: 0, hint: '社内LAN（青枠内）のハブ配線は無事！外へ出ない通信なら動くよ！', exp: '屋外WANが切れても、社内LAN内のPC⇄ハブ⇄プリンタは繋がっているため<strong>社内LANのプリンタで印刷する</strong>ことができます。' }
                ]
            }
        ],
        redPenCases: [
            {
                id: 'pkt-rp1', tab: '答案1：パケットは回線占有？', student: '🎩 長電話マダム猫の答案',
                intro: '2026共通テスト追試にも出た「パケット交換の誤解」をそのまま書いている！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: 'インターネットではデータを細かく分割してヘッダを付けたパケットとして送信するざます。', isWrong: false },
                    { text: 'パケット交換方式ではデータを結合してパケットにすることで回線を1組で占有できるざます！', isWrong: true },
                    { text: '無通信時間にも別利用者のパケットが通れるため回線の利用効率が高いざます。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ 回線交換とパケット交換を正しく区別させろ！',
                tsukkomiOpts: [
                    'パケット交換はデータを分割して回線を「共有」する方式！占有するのは回線交換だ！',
                    'パケット交換はヘッダを一切付けずに1本の電話線で送る方式だ！',
                    '回線交換の方が100人同時でも回線を共有できて効率的だ！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'pkt_vs_cir', name: '回線占有⇔共有あべこべ症', tip: '回線交換＝占有、パケット交換＝分割＆共有！' },
                exp: 'パケット交換は<strong>データを分割し、複数通信で回線を共有</strong>する方式です（回線占有は回線交換！）。'
            },
            {
                id: 'pkt-rp2', tab: '答案2：ハブが経路決定？', student: '🐱 配線迷子ねこの答案',
                intro: '2025共テ模試と同じ「ハブとルータの役割ごっちゃ」答案だ！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: 'アクセスポイントは複数の機器を無線(Wi-Fi)でLANへ接続する機器だニャ。', isWrong: false },
                    { text: 'ハブは異なるLANとWANの間でパケットの最適輸送経路を決定する機器だニャ！', isWrong: true },
                    { text: 'LAN内の有線接続にはハブ、外部ネットワークとの経路選択にはルータを使うニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ 経路決定（ルーティング）の担当機器を正せ！',
                tsukkomiOpts: [
                    '異なるLAN間で経路を決定するのは「ルータ」！ハブは同一LAN内の有線集約機器だ！',
                    '異なるLAN間で経路を決定するのは「HTTP」というケーブルだ！',
                    'ハブとルータとDNSサーバが全部ないと社内LANは絶対に作れない！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'lan_dev', name: 'ルータ⇔ハブ役割混同症', tip: '有線分岐＝ハブ、別ネットワーク間の中継＆経路決定＝ルータ！' },
                exp: '異なるネットワーク間でパケットの最適経路を決定するのは<strong>ルータ</strong>です。'
            },
            {
                id: 'pkt-rp3', tab: '答案3：ライブ配信にTCP強制？', student: '📹 カクカク配信猫の答案',
                intro: 'TCPとUDPの使い分けを逆にして大遅延を起こしている！<strong>間違い箇所をタップ</strong>せよ！',
                segments: [
                    { text: 'TCPは欠損パケットの再送と順序復元を行うため、Webやメールの正確な伝送に向くニャ。', isWrong: false },
                    { text: 'UDPは届かなかったパケットを何度も再送要求するため、最も信頼性が高く遅延が大きいニャ！', isWrong: true },
                    { text: 'リアルタイム音声通話やライブ配信では遅延を抑えるためUDPがよく使われるニャ。', isWrong: false }
                ],
                tsukkomiPrompt: '🖍️ UDPの本来の特徴をビシッと直せ！',
                tsukkomiOpts: [
                    '再送要求を行うのがTCP！UDPは再送せず軽量・高速でリアルタイム通信向きだ！',
                    'UDPはWebページ閲覧専用、TCPは電話専用のプロトコルだ！',
                    'TCPもUDPも欠損時は一切再送しないので全く同じだ！'
                ],
                tsukkomiAns: 0,
                diag: { id: 'tcp_udp', name: 'TCP⇔UDP特徴あべこべ症', tip: '信頼性・再送あり＝TCP ／ 速度・リアルタイム重視＝UDP！' },
                exp: '<strong>TCP</strong>＝再送あり・信頼性重視、<strong>UDP</strong>＝再送なし・速度重視です！'
            }
        ],
        generateSpeedQ: () => {
            const pool = [
                { tag: '交換方式', text: 'データを分割し複数人で回線を共有する方式は？', o: ['パケット交換', '回線交換', 'アナログ交換', '単信交換'], a: 0 },
                { tag: 'パケット', text: 'パケット先頭の「宛先・通し番号」が入る領域は？', o: ['ヘッダ', 'ペイロード', 'ドメイン', 'クッキー'], a: 0 },
                { tag: 'TCP/UDP', text: '欠損パケットを再送要求し順序通りに復元する規約は？', o: ['TCP', 'UDP', 'IP', 'HTTP'], a: 0 },
                { tag: 'TCP/UDP', text: '再送を省きライブ配信や通話の速度を優先する規約は？', o: ['UDP', 'TCP', 'SMTP', 'POP'], a: 0 },
                { tag: 'LAN機器', text: '異なるLAN間でパケットの転送経路を決める機器は？', o: ['ルータ', 'ハブ', 'アクセスポイント', 'モデム'], a: 0 },
                { tag: 'LAN機器', text: '複数の機器を無線(Wi-Fi)でLANへ接続する機器は？', o: ['アクセスポイント', 'ハブ', 'ルータ', 'リピータ'], a: 0 },
                { tag: 'プロトコル', text: 'WebブラウザとWebサーバ間のデータ送受信規約は？', o: ['HTTP', 'SMTP', 'TCP', 'IP'], a: 0 }
            ];
            const p = pool[Math.floor(Math.random() * pool.length)];
            const ansTxt = p.o[p.a];
            const sh = [...p.o].sort(() => Math.random() - 0.5);
            return { tag: p.tag, text: p.text, opts: sh, ans: sh.indexOf(ansTxt) };
        },
        projectorQuestions: [
            { badge: 'LIVE Q1 // 交換方式', q: 'パケット交換方式について正しい記述はどれ？（2026追試型）', choices: ['① 1組で回線を占有し続ける', '② データを分割し回線を複数で共有する', '③ 途中経路が切れると絶対通信不能', '④ 宛先情報なしで送信する'], ans: 1, exp: '分割＋ヘッダ付与で回線を共有し、障害時は別経路へう回できるのがパケット交換！' },
            { badge: 'LIVE Q2 // TCP vs UDP', q: '経路上でパケットが失われたとき再送して確実に届けるプロトコルは？', choices: ['① UDP', '② TCP', '③ DNS', '④ IP'], ans: 1, exp: '再送制御・順序復元＝TCP！速度重視の送りっぱなし＝UDP！' },
            { badge: 'LIVE Q3 // LAN機器', q: '社内LANとインターネット(WAN)を結びパケットの経路を決める機器は？', choices: ['① ハブ', '② アクセスポイント', '③ ルータ', '④ プリンタ'], ans: 2, exp: '有線分岐＝ハブ、無線＝アクセスポイント、別ネットワークへの経路決定＝ルータ！' },
            { badge: 'LIVE Q4 // プロトコル', q: 'WebブラウザとWebサーバの間でHTML等をやり取りするプロトコルは？', choices: ['① HTTP', '② SMTP', '③ POP', '④ ARP'], ans: 0, exp: 'Web閲覧＝HTTP(S)、メール送信＝SMTP、メール受信＝POP/IMAP！' },
            { badge: 'LIVE Q5 // 屋外断線', q: 'ルータより外のインターネット回線が断線！社内LAN内でまだ動くのは？', choices: ['① 外部サイト閲覧', '② 社内LAN接続プリンタでの印刷', '③ 海外へのメール送信', '④ クラウド保存'], ans: 1, exp: '社内LANのハブ配線は無事なので、LAN内のプリンタ印刷やファイル共有は動作する！' }
        ]
    });

    window.appExamSuite = suite;
    const bindBtns = () => {
        document.getElementById('btn-suite-mock')?.addEventListener('click', () => suite.openMock());
        document.getElementById('btn-suite-hub')?.addEventListener('click', () => suite.openHub());
        document.querySelectorAll('[data-suite-open="mock"]').forEach((b) => b.addEventListener('click', () => suite.openMock()));
        document.querySelectorAll('[data-suite-open="hub"]').forEach((b) => b.addEventListener('click', () => suite.openHub()));
    };
    if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', bindBtns);
    else bindBtns();
})();
