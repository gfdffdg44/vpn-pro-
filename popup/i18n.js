(function () {
  'use strict';

  const EN = {
    statusOn: 'Protection is on',
    statusOff: 'Protection is off',
    hintOn: 'Click the globe to disconnect',
    hintOff: 'Click the globe to connect',
    settings: 'Settings',
    support: 'Support',
    save: 'Save',
    cancel: 'Cancel',
    labelDisplayIcon: 'Show IP on icon',
    labelCloudflare: 'Proxy blocked hosting providers',
    labelUserProxy: 'Use my own proxy',
    labelUserDomains: 'Custom domain rules',
    proxyHelp: 'Enter the IP and port of your HTTP/S or SOCKS5 proxy.',
    domainsHelp: 'Format: domain.com, sub.domain.com or *.domain.com',
    noProxy: 'Do not proxy domains',
    onlyProxy: 'Proxy only these domains',
    addProxy: 'Also proxy these domains',
    allProxy: 'Proxy all traffic',
    msgSaved: 'Settings saved',
    msgProxyError: 'Invalid proxy address',
    msgSelectRule: 'Select at least one rule',
    msgConflict: 'Selected rules conflict',
    msgNeedOwnProxy: 'This option requires your own proxy',
    msgDomainsEmpty: 'The domain list is empty',
    msgInvalidDomain: 'Invalid domain',
    errNoAccess: 'No access to sites. Open browser settings and allow the extension to access site data.',
    errControlled: 'Another extension is controlling proxy settings.',
    errNoConfig: 'Could not load proxy config. Contact support: support@fastproxy.online',
    brandSub: 'VPN Online',
    on: 'ON',
    off: 'OFF'
  };

  const RU = {
    statusOn: 'Защита включена',
    statusOff: 'Защита выключена',
    hintOn: 'Нажмите на глобус, чтобы отключиться',
    hintOff: 'Нажмите на глобус, чтобы подключиться',
    settings: 'Настройки',
    support: 'Поддержка',
    save: 'Сохранить',
    cancel: 'Отмена',
    labelDisplayIcon: 'Показывать IP на иконке',
    labelCloudflare: 'Проксировать заблокированные хостинги',
    labelUserProxy: 'Использовать свой прокси',
    labelUserDomains: 'Настроить свой список сайтов',
    proxyHelp: 'Укажите IP и порт своего HTTP/S или SOCKS5 прокси.',
    domainsHelp: 'Формат: domain.com, sub.domain.com или *.domain.com',
    noProxy: 'Не проксировать домены',
    onlyProxy: 'Проксировать только эти домены',
    addProxy: 'Дополнительно проксировать домены',
    allProxy: 'Проксировать весь трафик',
    msgSaved: 'Настройки сохранены',
    msgProxyError: 'Неправильный адрес прокси',
    msgSelectRule: 'Выберите хотя бы одно правило',
    msgConflict: 'Выбранные правила конфликтуют',
    msgNeedOwnProxy: 'Для этой опции нужен свой прокси',
    msgDomainsEmpty: 'Список доменов пуст',
    msgInvalidDomain: 'Неправильный домен',
    errNoAccess: 'Нет доступа к сайтам. Откройте настройки браузера и разрешите расширению доступ к данным сайтов.',
    errControlled: 'Другое расширение управляет настройками прокси.',
    errNoConfig: 'Не удалось загрузить конфиг прокси. Напишите в поддержку: support@fastproxy.online',
    brandSub: 'VPN Online',
    on: 'ВКЛ',
    off: 'ВЫКЛ'
  };
  const UK = { ...RU,
    statusOn: 'Захист увімкнено', statusOff: 'Захист вимкнено',
    hintOn: 'Натисніть на глобус, щоб вимкнути', hintOff: 'Натисніть на глобус, щоб підключитися',
    settings: 'Налаштування', support: 'Підтримка', save: 'Зберегти', cancel: 'Скасувати',
    labelDisplayIcon: 'Показувати IP на іконці', labelCloudflare: 'Проксувати заблоковані хостинги',
    labelUserProxy: 'Використовувати свій проксі', labelUserDomains: 'Налаштувати свій список сайтів',
    proxyHelp: 'Вкажіть IP і порт свого HTTP/S або SOCKS5 проксі.',
    domainsHelp: 'Формат: domain.com, sub.domain.com або *.domain.com',
    noProxy: 'Не проксувати домени', onlyProxy: 'Проксувати лише ці домени',
    addProxy: 'Додатково проксувати домени', allProxy: 'Проксувати весь трафік',
    msgSaved: 'Налаштування збережено', msgProxyError: 'Неправильна адреса проксі',
    msgSelectRule: 'Виберіть хоча б одне правило', msgConflict: 'Вибрані правила конфліктують',
    msgNeedOwnProxy: 'Для цієї опції потрібен свій проксі', msgDomainsEmpty: 'Список доменів порожній',
    msgInvalidDomain: 'Неправильний домен',
    errNoAccess: 'Немає доступу до сайтів. Відкрийте налаштування браузера та дозвольте розширенню доступ до даних сайтів.',
    errControlled: 'Інше розширення керує налаштуваннями проксі.',
    errNoConfig: 'Не вдалося завантажити конфіг проксі. Напишіть у підтримку: support@fastproxy.online',
    brandSub: 'VPN Online', on: 'УВІМК', off: 'ВИМК'
  };

  const BE = { ...RU, statusOn:'Абарона ўключана', statusOff:'Абарона выключана', hintOn:'Націсніце на глобус, каб адключыць', hintOff:'Націсніце на глобус, каб падключыць', settings:'Налады', support:'Падтрымка', save:'Захаваць', cancel:'Адмена', labelDisplayIcon:'Паказваць IP на іконцы', labelCloudflare:'Праксіраваць заблакаваныя хостынгі', labelUserProxy:'Выкарыстоўваць свой проксі', labelUserDomains:'Наладзіць свой спіс сайтаў', proxyHelp:'Укажыце IP і порт свайго HTTP/S або SOCKS5 проксі.', domainsHelp:'Фармат: domain.com, sub.domain.com або *.domain.com', noProxy:'Не праксіраваць дамены', onlyProxy:'Праксіраваць толькі гэтыя дамены', addProxy:'Дадаткова праксіраваць дамены', allProxy:'Праксіраваць увесь трафік', msgSaved:'Налады захаваны', msgProxyError:'Няправільны адрас проксі', msgSelectRule:'Выберыце хаця б адно правіла', msgConflict:'Выбраныя правілы канфліктуюць', msgNeedOwnProxy:'Для гэтай опцыі патрэбны свой проксі', msgDomainsEmpty:'Спіс даменаў пусты', msgInvalidDomain:'Няправільны дамен', errNoAccess:'Няма доступу да сайтаў. Адкрыйце налады браўзера і дазвольце доступ да даных сайтаў.', errControlled:'Іншае пашырэнне кіруе наладамі проксі.', errNoConfig:'Не ўдалося загрузіць канфіг проксі. Напішыце ў падтрымку: support@fastproxy.online', on:'УКЛ', off:'ВЫКЛ' };

  const KK = { ...RU, statusOn:'Қорғаныс қосулы', statusOff:'Қорғаныс өшірулі', hintOn:'Ажырату үшін глобусты басыңыз', hintOff:'Қосу үшін глобусты басыңыз', settings:'Баптаулар', support:'Қолдау', save:'Сақтау', cancel:'Болдырмау', labelDisplayIcon:'Белгішеде IP көрсету', labelCloudflare:'Бұғатталған хостингтерді проксилеу', labelUserProxy:'Өз проксиді пайдалану', labelUserDomains:'Өз сайттар тізімін баптау', proxyHelp:'HTTP/S немесе SOCKS5 проксидің IP және портын енгізіңіз.', domainsHelp:'Пішім: domain.com, sub.domain.com немесе *.domain.com', noProxy:'Домендерді проксилемеу', onlyProxy:'Тек осы домендерді проксилеу', addProxy:'Қосымша домендерді проксилеу', allProxy:'Барлық трафикті проксилеу', msgSaved:'Баптаулар сақталды', msgProxyError:'Прокси мекенжайы қате', msgSelectRule:'Кемінде бір ережені таңдаңыз', msgConflict:'Таңдалған ережелер қайшы', msgNeedOwnProxy:'Бұл опция үшін өз проксиіңіз керек', msgDomainsEmpty:'Домендер тізімі бос', msgInvalidDomain:'Домен қате', errNoAccess:'Сайттарға қолжетімдік жоқ. Браузер баптауларында сайт деректеріне рұқсат беріңіз.', errControlled:'Басқа кеңейту прокси баптауларын басқарып тұр.', errNoConfig:'Прокси конфигін жүктеу мүмкін болмады. Қолдауға жазыңыз: support@fastproxy.online', on:'ҚОСУЛЫ', off:'ӨШІРУЛІ' };

  const DE = { ...EN, statusOn:'Schutz ist aktiv', statusOff:'Schutz ist aus', hintOn:'Klicke auf den Globus, um die Verbindung zu trennen', hintOff:'Klicke auf den Globus, um dich zu verbinden', settings:'Einstellungen', support:'Support', save:'Speichern', cancel:'Abbrechen', labelDisplayIcon:'IP im Symbol anzeigen', labelCloudflare:'Blockierte Hostings proxyen', labelUserProxy:'Eigenen Proxy verwenden', labelUserDomains:'Eigene Domainliste', proxyHelp:'Gib IP und Port deines HTTP/S- oder SOCKS5-Proxys ein.', domainsHelp:'Format: domain.com, sub.domain.com oder *.domain.com', noProxy:'Domains nicht proxyen', onlyProxy:'Nur diese Domains proxyen', addProxy:'Diese Domains zusätzlich proxyen', allProxy:'Gesamten Datenverkehr proxyen', msgSaved:'Einstellungen gespeichert', msgProxyError:'Ungültige Proxy-Adresse', msgSelectRule:'Wähle mindestens eine Regel', msgConflict:'Ausgewählte Regeln stehen im Konflikt', msgNeedOwnProxy:'Diese Option erfordert einen eigenen Proxy', msgDomainsEmpty:'Domainliste ist leer', msgInvalidDomain:'Ungültige Domain', errNoAccess:'Kein Zugriff auf Websites. Erlaube der Erweiterung in den Browsereinstellungen den Zugriff auf Websitedaten.', errControlled:'Eine andere Erweiterung steuert die Proxy-Einstellungen.', errNoConfig:'Proxy-Konfiguration konnte nicht geladen werden. Kontakt: support@fastproxy.online', on:'AN', off:'AUS' };

  const FR = { ...EN, statusOn:'Protection activée', statusOff:'Protection désactivée', hintOn:'Cliquez sur le globe pour vous déconnecter', hintOff:'Cliquez sur le globe pour vous connecter', settings:'Paramètres', support:'Support', save:'Enregistrer', cancel:'Annuler', labelDisplayIcon:"Afficher l'IP sur l'icône", labelCloudflare:'Proxy pour les hébergements bloqués', labelUserProxy:'Utiliser mon propre proxy', labelUserDomains:'Liste de domaines personnalisée', proxyHelp:"Saisissez l'IP et le port de votre proxy HTTP/S ou SOCKS5.", domainsHelp:'Format : domain.com, sub.domain.com ou *.domain.com', noProxy:'Ne pas proxifier les domaines', onlyProxy:'Proxifier uniquement ces domaines', addProxy:'Proxifier aussi ces domaines', allProxy:'Proxifier tout le trafic', msgSaved:'Paramètres enregistrés', msgProxyError:'Adresse proxy invalide', msgSelectRule:'Sélectionnez au moins une règle', msgConflict:'Les règles sélectionnées sont en conflit', msgNeedOwnProxy:'Cette option nécessite votre propre proxy', msgDomainsEmpty:'La liste de domaines est vide', msgInvalidDomain:'Domaine invalide', errNoAccess:"Pas d'accès aux sites. Autorisez l'extension à accéder aux données des sites dans les paramètres du navigateur.", errControlled:'Une autre extension contrôle les paramètres proxy.', errNoConfig:"Impossible de charger la configuration du proxy. Contactez le support : support@fastproxy.online", on:'ON', off:'OFF' };

  const ES = { ...EN, statusOn:'Protección activada', statusOff:'Protección desactivada', hintOn:'Haz clic en el globo para desconectar', hintOff:'Haz clic en el globo para conectar', settings:'Ajustes', support:'Soporte', save:'Guardar', cancel:'Cancelar', labelDisplayIcon:'Mostrar IP en el icono', labelCloudflare:'Proxear alojamientos bloqueados', labelUserProxy:'Usar mi propio proxy', labelUserDomains:'Lista de dominios personalizada', proxyHelp:'Introduce la IP y el puerto de tu proxy HTTP/S o SOCKS5.', domainsHelp:'Formato: domain.com, sub.domain.com o *.domain.com', noProxy:'No proxear dominios', onlyProxy:'Proxear solo estos dominios', addProxy:'Proxear también estos dominios', allProxy:'Proxear todo el tráfico', msgSaved:'Ajustes guardados', msgProxyError:'Dirección de proxy no válida', msgSelectRule:'Selecciona al menos una regla', msgConflict:'Las reglas seleccionadas entran en conflicto', msgNeedOwnProxy:'Esta opción requiere tu propio proxy', msgDomainsEmpty:'La lista de dominios está vacía', msgInvalidDomain:'Dominio no válido', errNoAccess:'Sin acceso a los sitios. Permite que la extensión acceda a los datos de sitios en la configuración del navegador.', errControlled:'Otra extensión controla la configuración del proxy.', errNoConfig:'No se pudo cargar la configuración del proxy. Contacta con soporte: support@fastproxy.online', on:'ON', off:'OFF' };

  const PT = { ...EN, statusOn:'Proteção ativada', statusOff:'Proteção desativada', hintOn:'Clique no globo para desconectar', hintOff:'Clique no globo para conectar', settings:'Configurações', support:'Suporte', save:'Salvar', cancel:'Cancelar', labelDisplayIcon:'Mostrar IP no ícone', labelCloudflare:'Usar proxy para hospedagens bloqueadas', labelUserProxy:'Usar meu próprio proxy', labelUserDomains:'Lista personalizada de domínios', proxyHelp:'Insira o IP e a porta do seu proxy HTTP/S ou SOCKS5.', domainsHelp:'Formato: domain.com, sub.domain.com ou *.domain.com', noProxy:'Não usar proxy para domínios', onlyProxy:'Usar proxy apenas para estes domínios', addProxy:'Também usar proxy para estes domínios', allProxy:'Usar proxy para todo o tráfego', msgSaved:'Configurações salvas', msgProxyError:'Endereço de proxy inválido', msgSelectRule:'Selecione pelo menos uma regra', msgConflict:'As regras selecionadas entram em conflito', msgNeedOwnProxy:'Esta opção requer seu próprio proxy', msgDomainsEmpty:'A lista de domínios está vazia', msgInvalidDomain:'Domínio inválido', errNoAccess:'Sem acesso aos sites. Permita o acesso aos dados dos sites nas configurações do navegador.', errControlled:'Outra extensão está controlando as configurações de proxy.', errNoConfig:'Não foi possível carregar a configuração do proxy. Contate o suporte: support@fastproxy.online', on:'ON', off:'OFF' };

  const IT = { ...EN, statusOn:'Protezione attiva', statusOff:'Protezione disattivata', hintOn:'Clicca il globo per disconnetterti', hintOff:'Clicca il globo per connetterti', settings:'Impostazioni', support:'Supporto', save:'Salva', cancel:'Annulla', labelDisplayIcon:"Mostra IP sull'icona", labelCloudflare:'Proxy per hosting bloccati', labelUserProxy:'Usa il mio proxy', labelUserDomains:'Elenco domini personalizzato', proxyHelp:'Inserisci IP e porta del tuo proxy HTTP/S o SOCKS5.', domainsHelp:'Formato: domain.com, sub.domain.com o *.domain.com', noProxy:'Non usare proxy per i domini', onlyProxy:'Usa proxy solo per questi domini', addProxy:'Usa proxy anche per questi domini', allProxy:'Usa proxy per tutto il traffico', msgSaved:'Impostazioni salvate', msgProxyError:'Indirizzo proxy non valido', msgSelectRule:'Seleziona almeno una regola', msgConflict:'Le regole selezionate sono in conflitto', msgNeedOwnProxy:'Questa opzione richiede un proxy personale', msgDomainsEmpty:"L'elenco dei domini è vuoto", msgInvalidDomain:'Dominio non valido', errNoAccess:"Nessun accesso ai siti. Consenti l'accesso ai dati dei siti nelle impostazioni del browser.", errControlled:"Un'altra estensione controlla le impostazioni del proxy.", errNoConfig:'Impossibile caricare la configurazione proxy. Contatta il supporto: support@fastproxy.online', on:'ON', off:'OFF' };
  const TR = { ...EN, statusOn:'Koruma açık', statusOff:'Koruma kapalı', hintOn:'Bağlantıyı kesmek için küreye tıklayın', hintOff:'Bağlanmak için küreye tıklayın', settings:'Ayarlar', support:'Destek', save:'Kaydet', cancel:'İptal', labelDisplayIcon:'Simgede IP göster', labelCloudflare:'Engellenen barındırmaları proxy ile aç', labelUserProxy:'Kendi proxy\'mi kullan', labelUserDomains:'Özel alan adı listesi', proxyHelp:'HTTP/S veya SOCKS5 proxy IP ve portunu girin.', domainsHelp:'Biçim: domain.com, sub.domain.com veya *.domain.com', noProxy:'Bu alan adlarını proxy\'leme', onlyProxy:'Yalnızca bu alan adlarını proxy\'le', addProxy:'Bu alan adlarını da proxy\'le', allProxy:'Tüm trafiği proxy\'le', msgSaved:'Ayarlar kaydedildi', msgProxyError:'Geçersiz proxy adresi', msgSelectRule:'En az bir kural seçin', msgConflict:'Seçilen kurallar çakışıyor', msgNeedOwnProxy:'Bu seçenek kendi proxy\'nizi gerektirir', msgDomainsEmpty:'Alan adı listesi boş', msgInvalidDomain:'Geçersiz alan adı', errNoAccess:'Sitelere erişim yok. Tarayıcı ayarlarından uzantıya site verilerine erişim izni verin.', errControlled:'Başka bir uzantı proxy ayarlarını kontrol ediyor.', errNoConfig:'Proxy yapılandırması yüklenemedi. Destek: support@fastproxy.online', on:'AÇIK', off:'KAPALI' };

  const PL = { ...EN, statusOn:'Ochrona włączona', statusOff:'Ochrona wyłączona', hintOn:'Kliknij globus, aby rozłączyć', hintOff:'Kliknij globus, aby połączyć', settings:'Ustawienia', support:'Wsparcie', save:'Zapisz', cancel:'Anuluj', labelDisplayIcon:'Pokaż IP na ikonie', labelCloudflare:'Proxy dla zablokowanych hostingów', labelUserProxy:'Użyj własnego proxy', labelUserDomains:'Własna lista domen', proxyHelp:'Podaj IP i port swojego proxy HTTP/S lub SOCKS5.', domainsHelp:'Format: domain.com, sub.domain.com lub *.domain.com', noProxy:'Nie proxyuj domen', onlyProxy:'Proxyuj tylko te domeny', addProxy:'Dodatkowo proxyuj te domeny', allProxy:'Proxyuj cały ruch', msgSaved:'Ustawienia zapisane', msgProxyError:'Nieprawidłowy adres proxy', msgSelectRule:'Wybierz co najmniej jedną regułę', msgConflict:'Wybrane reguły są sprzeczne', msgNeedOwnProxy:'Ta opcja wymaga własnego proxy', msgDomainsEmpty:'Lista domen jest pusta', msgInvalidDomain:'Nieprawidłowa domena', errNoAccess:'Brak dostępu do witryn. Zezwól rozszerzeniu na dostęp do danych witryn w ustawieniach przeglądarki.', errControlled:'Inne rozszerzenie kontroluje ustawienia proxy.', errNoConfig:'Nie udało się załadować konfiguracji proxy. Kontakt: support@fastproxy.online', on:'WŁ.', off:'WYŁ.' };

  const NL = { ...EN, statusOn:'Beveiliging aan', statusOff:'Beveiliging uit', hintOn:'Klik op de wereldbol om te verbreken', hintOff:'Klik op de wereldbol om te verbinden', settings:'Instellingen', support:'Ondersteuning', save:'Opslaan', cancel:'Annuleren', labelDisplayIcon:'IP op pictogram tonen', labelCloudflare:'Geblokkeerde hostings via proxy', labelUserProxy:'Eigen proxy gebruiken', labelUserDomains:'Eigen domeinlijst', proxyHelp:'Voer het IP en de poort van je HTTP/S- of SOCKS5-proxy in.', domainsHelp:'Formaat: domain.com, sub.domain.com of *.domain.com', noProxy:'Deze domeinen niet proxyen', onlyProxy:'Alleen deze domeinen proxyen', addProxy:'Deze domeinen ook proxyen', allProxy:'Al het verkeer proxyen', msgSaved:'Instellingen opgeslagen', msgProxyError:'Ongeldig proxyadres', msgSelectRule:'Selecteer minstens één regel', msgConflict:'Geselecteerde regels conflicteren', msgNeedOwnProxy:'Deze optie vereist een eigen proxy', msgDomainsEmpty:'Domeinlijst is leeg', msgInvalidDomain:'Ongeldig domein', errNoAccess:'Geen toegang tot sites. Geef de extensie toegang tot sitegegevens in de browserinstellingen.', errControlled:'Een andere extensie beheert de proxy-instellingen.', errNoConfig:'Proxyconfiguratie kon niet worden geladen. Contact: support@fastproxy.online', on:'AAN', off:'UIT' };

  const CS = { ...EN, statusOn:'Ochrana zapnuta', statusOff:'Ochrana vypnuta', hintOn:'Kliknutím na glóbus se odpojíte', hintOff:'Kliknutím na glóbus se připojíte', settings:'Nastavení', support:'Podpora', save:'Uložit', cancel:'Zrušit', labelDisplayIcon:'Zobrazit IP na ikoně', labelCloudflare:'Proxy pro blokované hostingy', labelUserProxy:'Použít vlastní proxy', labelUserDomains:'Vlastní seznam domén', proxyHelp:'Zadejte IP a port vašeho HTTP/S nebo SOCKS5 proxy.', domainsHelp:'Formát: domain.com, sub.domain.com nebo *.domain.com', noProxy:'Neproxyovat domény', onlyProxy:'Proxyovat pouze tyto domény', addProxy:'Dodatečně proxyovat domény', allProxy:'Proxyovat veškerý provoz', msgSaved:'Nastavení uloženo', msgProxyError:'Neplatná adresa proxy', msgSelectRule:'Vyberte alespoň jedno pravidlo', msgConflict:'Vybraná pravidla jsou v konfliktu', msgNeedOwnProxy:'Tato možnost vyžaduje vlastní proxy', msgDomainsEmpty:'Seznam domén je prázdný', msgInvalidDomain:'Neplatná doména', errNoAccess:'Žádný přístup k webům. Povolte rozšíření přístup k datům webů v nastavení prohlížeče.', errControlled:'Jiné rozšíření ovládá nastavení proxy.', errNoConfig:'Nepodařilo se načíst konfiguraci proxy. Kontakt: support@fastproxy.online', on:'ZAP', off:'VYP' };

  const RO = { ...EN, statusOn:'Protecție activată', statusOff:'Protecție dezactivată', hintOn:'Faceți clic pe glob pentru a vă deconecta', hintOff:'Faceți clic pe glob pentru a vă conecta', settings:'Setări', support:'Suport', save:'Salvează', cancel:'Anulează', labelDisplayIcon:'Afișează IP pe pictogramă', labelCloudflare:'Proxy pentru găzduiri blocate', labelUserProxy:'Folosește propriul proxy', labelUserDomains:'Listă personalizată de domenii', proxyHelp:'Introduceți IP-ul și portul proxy-ului HTTP/S sau SOCKS5.', domainsHelp:'Format: domain.com, sub.domain.com sau *.domain.com', noProxy:'Nu folosi proxy pentru domenii', onlyProxy:'Folosește proxy doar pentru aceste domenii', addProxy:'Folosește proxy și pentru aceste domenii', allProxy:'Folosește proxy pentru tot traficul', msgSaved:'Setări salvate', msgProxyError:'Adresă proxy invalidă', msgSelectRule:'Selectați cel puțin o regulă', msgConflict:'Regulile selectate intră în conflict', msgNeedOwnProxy:'Această opțiune necesită propriul proxy', msgDomainsEmpty:'Lista de domenii este goală', msgInvalidDomain:'Domeniu invalid', errNoAccess:'Fără acces la site-uri. Permiteți extensiei accesul la datele site-urilor din setările browserului.', errControlled:'O altă extensie controlează setările proxy.', errNoConfig:'Nu s-a putut încărca configurația proxy. Contact: support@fastproxy.online', on:'PORNIT', off:'OPRIT' };

  const EL = { ...EN, statusOn:'Η προστασία είναι ενεργή', statusOff:'Η προστασία είναι ανενεργή', hintOn:'Κάντε κλικ στην υδρόγειο για αποσύνδεση', hintOff:'Κάντε κλικ στην υδρόγειο για σύνδεση', settings:'Ρυθμίσεις', support:'Υποστήριξη', save:'Αποθήκευση', cancel:'Ακύρωση', labelDisplayIcon:'Εμφάνιση IP στο εικονίδιο', labelCloudflare:'Proxy για αποκλεισμένα hostings', labelUserProxy:'Χρήση δικού μου proxy', labelUserDomains:'Προσαρμοσμένη λίστα τομέων', proxyHelp:'Εισάγετε IP και θύρα του HTTP/S ή SOCKS5 proxy.', domainsHelp:'Μορφή: domain.com, sub.domain.com ή *.domain.com', noProxy:'Να μην γίνεται proxy στους τομείς', onlyProxy:'Proxy μόνο σε αυτούς τους τομείς', addProxy:'Επιπλέον proxy σε αυτούς τους τομείς', allProxy:'Proxy σε όλη την κίνηση', msgSaved:'Οι ρυθμίσεις αποθηκεύτηκαν', msgProxyError:'Μη έγκυρη διεύθυνση proxy', msgSelectRule:'Επιλέξτε τουλάχιστον έναν κανόνα', msgConflict:'Οι επιλεγμένοι κανόνες συγκρούονται', msgNeedOwnProxy:'Αυτή η επιλογή απαιτεί δικό σας proxy', msgDomainsEmpty:'Η λίστα τομέων είναι κενή', msgInvalidDomain:'Μη έγκυρος τομέας', errNoAccess:'Δεν υπάρχει πρόσβαση σε ιστότοπους. Επιτρέψτε την πρόσβαση στα δεδομένα ιστότοπων από τις ρυθμίσεις του προγράμματος περιήγησης.', errControlled:'Μια άλλη επέκταση ελέγχει τις ρυθμίσεις proxy.', errNoConfig:'Δεν ήταν δυνατή η φόρτωση της ρύθμισης proxy. Επικοινωνία: support@fastproxy.online', on:'ON', off:'OFF' };

  const HU = { ...EN, statusOn:'Védelem bekapcsolva', statusOff:'Védelem kikapcsolva', hintOn:'Kattintson a földgömbre a bontáshoz', hintOff:'Kattintson a földgömbre a csatlakozáshoz', settings:'Beállítások', support:'Támogatás', save:'Mentés', cancel:'Mégse', labelDisplayIcon:'IP megjelenítése az ikonon', labelCloudflare:'Blokkolt tárhelyek proxyzása', labelUserProxy:'Saját proxy használata', labelUserDomains:'Egyéni domainlista', proxyHelp:'Adja meg a HTTP/S vagy SOCKS5 proxy IP-címét és portját.', domainsHelp:'Formátum: domain.com, sub.domain.com vagy *.domain.com', noProxy:'Ne proxyzza ezeket a domaineket', onlyProxy:'Csak ezeket a domaineket proxyzza', addProxy:'Ezeket a domaineket is proxyzza', allProxy:'Minden forgalom proxyzása', msgSaved:'Beállítások mentve', msgProxyError:'Érvénytelen proxy cím', msgSelectRule:'Válasszon legalább egy szabályt', msgConflict:'A kiválasztott szabályok ütköznek', msgNeedOwnProxy:'Ehhez a beállításhoz saját proxy szükséges', msgDomainsEmpty:'A domainlista üres', msgInvalidDomain:'Érvénytelen domain', errNoAccess:'Nincs hozzáférés a webhelyekhez. Engedélyezze a bővítménynek a webhelyadatok elérését a böngésző beállításaiban.', errControlled:'Egy másik bővítmény vezérli a proxy beállításait.', errNoConfig:'Nem sikerült betölteni a proxy konfigurációt. Kapcsolat: support@fastproxy.online', on:'BE', off:'KI' };

  const SV = { ...EN, statusOn:'Skyddet är på', statusOff:'Skyddet är av', hintOn:'Klicka på globen för att koppla från', hintOff:'Klicka på globen för att ansluta', settings:'Inställningar', support:'Support', save:'Spara', cancel:'Avbryt', labelDisplayIcon:'Visa IP på ikonen', labelCloudflare:'Proxy för blockerade webbhotell', labelUserProxy:'Använd min egen proxy', labelUserDomains:'Egen domänlista', proxyHelp:'Ange IP och port för din HTTP/S- eller SOCKS5-proxy.', domainsHelp:'Format: domain.com, sub.domain.com eller *.domain.com', noProxy:'Proxy inte dessa domäner', onlyProxy:'Proxy endast dessa domäner', addProxy:'Proxy även dessa domäner', allProxy:'Proxy all trafik', msgSaved:'Inställningar sparade', msgProxyError:'Ogiltig proxyadress', msgSelectRule:'Välj minst en regel', msgConflict:'Valda regler står i konflikt', msgNeedOwnProxy:'Det här alternativet kräver en egen proxy', msgDomainsEmpty:'Domänlistan är tom', msgInvalidDomain:'Ogiltig domän', errNoAccess:'Ingen åtkomst till webbplatser. Tillåt tillägget att komma åt webbplatsdata i webbläsarens inställningar.', errControlled:'Ett annat tillägg styr proxyinställningarna.', errNoConfig:'Kunde inte läsa in proxykonfigurationen. Kontakt: support@fastproxy.online', on:'PÅ', off:'AV' };
  const AR = { ...EN, statusOn:'الحماية مفعّلة', statusOff:'الحماية متوقفة', hintOn:'انقر على الكرة الأرضية لقطع الاتصال', hintOff:'انقر على الكرة الأرضية للاتصال', settings:'الإعدادات', support:'الدعم', save:'حفظ', cancel:'إلغاء', labelDisplayIcon:'إظهار IP على الأيقونة', labelCloudflare:'استخدام البروكسي للاستضافات المحجوبة', labelUserProxy:'استخدام البروكسي الخاص بي', labelUserDomains:'قائمة نطاقات مخصصة', proxyHelp:'أدخل IP والمنفذ لبروكسي HTTP/S أو SOCKS5.', domainsHelp:'الصيغة: domain.com أو sub.domain.com أو *.domain.com', noProxy:'عدم استخدام البروكسي لهذه النطاقات', onlyProxy:'استخدام البروكسي لهذه النطاقات فقط', addProxy:'استخدام البروكسي لهذه النطاقات أيضاً', allProxy:'استخدام البروكسي لكل حركة المرور', msgSaved:'تم حفظ الإعدادات', msgProxyError:'عنوان البروكسي غير صالح', msgSelectRule:'اختر قاعدة واحدة على الأقل', msgConflict:'القواعد المحددة متعارضة', msgNeedOwnProxy:'يتطلب هذا الخيار بروكسي خاصاً بك', msgDomainsEmpty:'قائمة النطاقات فارغة', msgInvalidDomain:'نطاق غير صالح', errNoAccess:'لا يوجد وصول إلى المواقع. اسمح للإضافة بالوصول إلى بيانات المواقع من إعدادات المتصفح.', errControlled:'إضافة أخرى تتحكم في إعدادات البروكسي.', errNoConfig:'تعذر تحميل إعدادات البروكسي. تواصل مع الدعم: support@fastproxy.online', on:'تشغيل', off:'إيقاف' };

  const FA = { ...EN, statusOn:'محافظت روشن است', statusOff:'محافظت خاموش است', hintOn:'برای قطع اتصال روی کره کلیک کنید', hintOff:'برای اتصال روی کره کلیک کنید', settings:'تنظیمات', support:'پشتیبانی', save:'ذخیره', cancel:'لغو', labelDisplayIcon:'نمایش IP روی آیکن', labelCloudflare:'پروکسی برای هاست‌های مسدود', labelUserProxy:'استفاده از پروکسی شخصی', labelUserDomains:'فهرست دامنه سفارشی', proxyHelp:'IP و پورت پروکسی HTTP/S یا SOCKS5 را وارد کنید.', domainsHelp:'قالب: domain.com یا sub.domain.com یا *.domain.com', noProxy:'این دامنه‌ها پروکسی نشوند', onlyProxy:'فقط این دامنه‌ها پروکسی شوند', addProxy:'این دامنه‌ها هم پروکسی شوند', allProxy:'همه ترافیک پروکسی شود', msgSaved:'تنظیمات ذخیره شد', msgProxyError:'آدرس پروکسی نامعتبر است', msgSelectRule:'حداقل یک rule انتخاب کنید', msgConflict:'قواعد انتخاب‌شده با هم تداخل دارند', msgNeedOwnProxy:'این گزینه به پروکسی شخصی نیاز دارد', msgDomainsEmpty:'فهرست دامنه خالی است', msgInvalidDomain:'دامنه نامعتبر', errNoAccess:'دسترسی به سایت‌ها وجود ندارد. در تنظیمات مرورگر به افزونه دسترسی داده شود.', errControlled:'افزونه دیگری تنظیمات پروکسی را کنترل می‌کند.', errNoConfig:'پیکربندی پروکسی بارگذاری نشد. پشتیبانی: support@fastproxy.online', on:'روشن', off:'خاموش' };

  const HE = { ...EN, statusOn:'ההגנה פעילה', statusOff:'ההגנה כבויה', hintOn:'לחץ על הגלובוס כדי להתנתק', hintOff:'לחץ על הגלובוס כדי להתחבר', settings:'הגדרות', support:'תמיכה', save:'שמור', cancel:'ביטול', labelDisplayIcon:'הצג IP בסמל', labelCloudflare:'פרוקסי לאירוחים חסומים', labelUserProxy:'השתמש בפרוקסי משלך', labelUserDomains:'רשימת דומיינים מותאמת', proxyHelp:'הזן IP ופורט של פרוקסי HTTP/S או SOCKS5.', domainsHelp:'פורמט: domain.com, sub.domain.com או *.domain.com', noProxy:'לא להעביר בדומיינים דרך פרוקסי', onlyProxy:'להעביר רק דומיינים אלו דרך פרוקסי', addProxy:'להעביר גם דומיינים אלו דרך פרוקסי', allProxy:'להעביר את כל התעבורה דרך פרוקסי', msgSaved:'ההגדרות נשמרו', msgProxyError:'כתובת פרוקסי לא תקינה', msgSelectRule:'בחר לפחות כלל אחד', msgConflict:'הכללים שנבחרו סותרים זה את זה', msgNeedOwnProxy:'אפשרות זו דורשת פרוקסי משלך', msgDomainsEmpty:'רשימת הדומיינים ריקה', msgInvalidDomain:'דומיין לא תקין', errNoAccess:'אין גישה לאתרים. אפשר לתוסף גישה לנתוני אתרים בהגדרות הדפדפן.', errControlled:'תוסף אחר שולט בהגדרות הפרוקסי.', errNoConfig:'לא ניתן לטעון את תצורת הפרוקסי. פנה לתמיכה: support@fastproxy.online', on:'פעיל', off:'כבוי' };

  const HI = { ...EN, statusOn:'सुरक्षा चालू है', statusOff:'सुरक्षा बंद है', hintOn:'डिस्कनेक्ट करने के लिए ग्लोब पर क्लिक करें', hintOff:'कनेक्ट करने के लिए ग्लोब पर क्लिक करें', settings:'सेटिंग्स', support:'सहायता', save:'सहेजें', cancel:'रद्द करें', labelDisplayIcon:'आइकन पर IP दिखाएं', labelCloudflare:'ब्लॉक किए गए होस्टिंग को प्रॉक्सी करें', labelUserProxy:'अपना प्रॉक्सी उपयोग करें', labelUserDomains:'कस्टम डोमेन सूची', proxyHelp:'अपने HTTP/S या SOCKS5 प्रॉक्सी का IP और पोर्ट दर्ज करें।', domainsHelp:'प्रारूप: domain.com, sub.domain.com या *.domain.com', noProxy:'इन डोमेन को प्रॉक्सी न करें', onlyProxy:'केवल इन डोमेन को प्रॉक्सी करें', addProxy:'इन डोमेन को भी प्रॉक्सी करें', allProxy:'सारा ट्रैफ़िक प्रॉक्सी करें', msgSaved:'सेटिंग्स सहेजी गईं', msgProxyError:'अमान्य प्रॉक्सी पता', msgSelectRule:'कम से कम एक नियम चुनें', msgConflict:'चयनित नियम आपस में टकरा रहे हैं', msgNeedOwnProxy:'इस विकल्प के लिए अपना प्रॉक्सी चाहिए', msgDomainsEmpty:'डोमेन सूची खाली है', msgInvalidDomain:'अमान्य डोमेन', errNoAccess:'साइटों तक पहुंच नहीं है। ब्राउज़र सेटिंग्स में एक्सटेंशन को साइट डेटा की अनुमति दें।', errControlled:'कोई अन्य एक्सटेंशन प्रॉक्सी सेटिंग्स को नियंत्रित कर रहा है।', errNoConfig:'प्रॉक्सी कॉन्फ़िग लोड नहीं हो सका। सहायता: support@fastproxy.online', on:'चालू', off:'बंद' };

  const BN = { ...EN, statusOn:'সুরক্ষা চালু', statusOff:'সুরক্ষা বন্ধ', hintOn:'সংযোগ বিচ্ছিন্ন করতে গ্লোবে ক্লিক করুন', hintOff:'সংযোগ করতে গ্লোবে ক্লিক করুন', settings:'সেটিংস', support:'সহায়তা', save:'সংরক্ষণ', cancel:'বাতিল', labelDisplayIcon:'আইকনে IP দেখান', labelCloudflare:'ব্লক করা হোস্টিং প্রক্সি করুন', labelUserProxy:'নিজের প্রক্সি ব্যবহার করুন', labelUserDomains:'কাস্টম ডোমেইন তালিকা', proxyHelp:'আপনার HTTP/S বা SOCKS5 প্রক্সির IP এবং পোর্ট দিন।', domainsHelp:'ফরম্যাট: domain.com, sub.domain.com বা *.domain.com', noProxy:'এই ডোমেইন প্রক্সি করবেন না', onlyProxy:'শুধু এই ডোমেইন প্রক্সি করুন', addProxy:'এই ডোমেইনও প্রক্সি করুন', allProxy:'সব ট্রাফিক প্রক্সি করুন', msgSaved:'সেটিংস সংরক্ষিত হয়েছে', msgProxyError:'অবৈধ প্রক্সি ঠিকানা', msgSelectRule:'কমপক্ষে একটি নিয়ম নির্বাচন করুন', msgConflict:'নির্বাচিত নিয়মগুলো একে অপরের সাথে সাংঘর্ষিক', msgNeedOwnProxy:'এই বিকল্পের জন্য নিজের প্রক্সি দরকার', msgDomainsEmpty:'ডোমেইন তালিকা খালি', msgInvalidDomain:'অবৈধ ডোমেইন', errNoAccess:'সাইটে প্রবেশাধিকার নেই। ব্রাউজার সেটিংসে এক্সটেনশনকে সাইট ডেটার অনুমতি দিন।', errControlled:'অন্য একটি এক্সটেনশন প্রক্সি সেটিংস নিয়ন্ত্রণ করছে।', errNoConfig:'প্রক্সি কনফিগ লোড করা যায়নি। সহায়তা: support@fastproxy.online', on:'চালু', off:'বন্ধ' };

  const ZH_CN = { ...EN, statusOn:'保护已开启', statusOff:'保护已关闭', hintOn:'点击地球仪断开连接', hintOff:'点击地球仪连接', settings:'设置', support:'支持', save:'保存', cancel:'取消', labelDisplayIcon:'在图标上显示 IP', labelCloudflare:'代理被屏蔽的托管服务', labelUserProxy:'使用我自己的代理', labelUserDomains:'自定义域名规则', proxyHelp:'输入您的 HTTP/S 或 SOCKS5 代理的 IP 和端口。', domainsHelp:'格式：domain.com、sub.domain.com 或 *.domain.com', noProxy:'不代理这些域名', onlyProxy:'仅代理这些域名', addProxy:'额外代理这些域名', allProxy:'代理所有流量', msgSaved:'设置已保存', msgProxyError:'代理地址无效', msgSelectRule:'请至少选择一条规则', msgConflict:'所选规则冲突', msgNeedOwnProxy:'此选项需要您自己的代理', msgDomainsEmpty:'域名列表为空', msgInvalidDomain:'域名无效', errNoAccess:'无法访问网站。请在浏览器设置中允许扩展访问网站数据。', errControlled:'另一个扩展正在控制代理设置。', errNoConfig:'无法加载代理配置。请联系支持：support@fastproxy.online', on:'开启', off:'关闭' };

  const ZH_TW = { ...EN, statusOn:'保護已開啟', statusOff:'保護已關閉', hintOn:'點擊地球儀以中斷連線', hintOff:'點擊地球儀以連線', settings:'設定', support:'支援', save:'儲存', cancel:'取消', labelDisplayIcon:'在圖示上顯示 IP', labelCloudflare:'代理被封鎖的主機服務', labelUserProxy:'使用我自己的代理', labelUserDomains:'自訂網域規則', proxyHelp:'輸入您的 HTTP/S 或 SOCKS5 代理的 IP 與連接埠。', domainsHelp:'格式：domain.com、sub.domain.com 或 *.domain.com', noProxy:'不要代理這些網域', onlyProxy:'僅代理這些網域', addProxy:'額外代理這些網域', allProxy:'代理所有流量', msgSaved:'設定已儲存', msgProxyError:'代理位址無效', msgSelectRule:'請至少選擇一條規則', msgConflict:'所選規則衝突', msgNeedOwnProxy:'此選項需要您自己的代理', msgDomainsEmpty:'網域清單為空', msgInvalidDomain:'網域無效', errNoAccess:'無法存取網站。請在瀏覽器設定中允許擴充功能存取網站資料。', errControlled:'另一個擴充功能正在控制代理設定。', errNoConfig:'無法載入代理設定。請聯絡支援：support@fastproxy.online', on:'開啟', off:'關閉' };

  const JA = { ...EN, statusOn:'保護はオンです', statusOff:'保護はオフです', hintOn:'地球をクリックして切断', hintOff:'地球をクリックして接続', settings:'設定', support:'サポート', save:'保存', cancel:'キャンセル', labelDisplayIcon:'アイコンにIPを表示', labelCloudflare:'ブロックされたホスティングをプロキシ', labelUserProxy:'自分のプロキシを使用', labelUserDomains:'カスタムドメイン一覧', proxyHelp:'HTTP/S または SOCKS5 プロキシのIPとポートを入力してください。', domainsHelp:'形式: domain.com、sub.domain.com、*.domain.com', noProxy:'これらのドメインをプロキシしない', onlyProxy:'これらのドメインのみプロキシ', addProxy:'これらのドメインも追加でプロキシ', allProxy:'すべてのトラフィックをプロキシ', msgSaved:'設定を保存しました', msgProxyError:'プロキシアドレスが無効です', msgSelectRule:'少なくとも1つのルールを選択してください', msgConflict:'選択したルールが競合しています', msgNeedOwnProxy:'このオプションには自分のプロキシが必要です', msgDomainsEmpty:'ドメイン一覧が空です', msgInvalidDomain:'無効なドメイン', errNoAccess:'サイトにアクセスできません。ブラウザ設定で拡張機能のサイトデータへのアクセスを許可してください。', errControlled:'別の拡張機能がプロキシ設定を制御しています。', errNoConfig:'プロキシ設定を読み込めませんでした。サポート: support@fastproxy.online', on:'オン', off:'オフ' };

  const KO = { ...EN, statusOn:'보호가 켜져 있습니다', statusOff:'보호가 꺼져 있습니다', hintOn:'지구본을 클릭하여 연결 해제', hintOff:'지구본을 클릭하여 연결', settings:'설정', support:'지원', save:'저장', cancel:'취소', labelDisplayIcon:'아이콘에 IP 표시', labelCloudflare:'차단된 호스팅 프록시', labelUserProxy:'내 프록시 사용', labelUserDomains:'사용자 지정 도메인 목록', proxyHelp:'HTTP/S 또는 SOCKS5 프록시의 IP와 포트를 입력하세요.', domainsHelp:'형식: domain.com, sub.domain.com 또는 *.domain.com', noProxy:'이 도메인은 프록시하지 않음', onlyProxy:'이 도메인만 프록시', addProxy:'이 도메인도 추가로 프록시', allProxy:'모든 트래픽 프록시', msgSaved:'설정이 저장되었습니다', msgProxyError:'잘못된 프록시 주소', msgSelectRule:'규칙을 하나 이상 선택하세요', msgConflict:'선택한 규칙이 충돌합니다', msgNeedOwnProxy:'이 옵션에는 자신의 프록시가 필요합니다', msgDomainsEmpty:'도메인 목록이 비어 있습니다', msgInvalidDomain:'잘못된 도메인', errNoAccess:'사이트에 접근할 수 없습니다. 브라우저 설정에서 확장 프로그램의 사이트 데이터 접근을 허용하세요.', errControlled:'다른 확장 프로그램이 프록시 설정을 제어하고 있습니다.', errNoConfig:'프록시 구성을 불러오지 못했습니다. 지원: support@fastproxy.online', on:'켜짐', off:'꺼짐' };

  const VI = { ...EN, statusOn:'Bảo vệ đang bật', statusOff:'Bảo vệ đang tắt', hintOn:'Nhấp vào quả địa cầu để ngắt kết nối', hintOff:'Nhấp vào quả địa cầu để kết nối', settings:'Cài đặt', support:'Hỗ trợ', save:'Lưu', cancel:'Hủy', labelDisplayIcon:'Hiển thị IP trên biểu tượng', labelCloudflare:'Proxy cho hosting bị chặn', labelUserProxy:'Dùng proxy của tôi', labelUserDomains:'Danh sách tên miền tùy chỉnh', proxyHelp:'Nhập IP và cổng của proxy HTTP/S hoặc SOCKS5.', domainsHelp:'Định dạng: domain.com, sub.domain.com hoặc *.domain.com', noProxy:'Không proxy các tên miền này', onlyProxy:'Chỉ proxy các tên miền này', addProxy:'Proxy thêm các tên miền này', allProxy:'Proxy toàn bộ lưu lượng', msgSaved:'Đã lưu cài đặt', msgProxyError:'Địa chỉ proxy không hợp lệ', msgSelectRule:'Chọn ít nhất một quy tắc', msgConflict:'Các quy tắc đã chọn xung đột', msgNeedOwnProxy:'Tùy chọn này cần proxy riêng của bạn', msgDomainsEmpty:'Danh sách tên miền trống', msgInvalidDomain:'Tên miền không hợp lệ', errNoAccess:'Không có quyền truy cập trang web. Hãy cho phép tiện ích truy cập dữ liệu trang web trong cài đặt trình duyệt.', errControlled:'Một tiện ích khác đang kiểm soát cài đặt proxy.', errNoConfig:'Không thể tải cấu hình proxy. Hỗ trợ: support@fastproxy.online', on:'BẬT', off:'TẮT' };

  const TH = { ...EN, statusOn:'การป้องกันเปิดอยู่', statusOff:'การป้องกันปิดอยู่', hintOn:'คลิกที่ลูกโลกเพื่อยกเลิกการเชื่อมต่อ', hintOff:'คลิกที่ลูกโลกเพื่อเชื่อมต่อ', settings:'การตั้งค่า', support:'ฝ่ายสนับสนุน', save:'บันทึก', cancel:'ยกเลิก', labelDisplayIcon:'แสดง IP บนไอคอน', labelCloudflare:'พร็อกซีโฮสติ้งที่ถูกบล็อก', labelUserProxy:'ใช้พร็อกซีของฉัน', labelUserDomains:'รายการโดเมนแบบกำหนดเอง', proxyHelp:'ป้อน IP และพอร์ตของพร็อกซี HTTP/S หรือ SOCKS5', domainsHelp:'รูปแบบ: domain.com, sub.domain.com หรือ *.domain.com', noProxy:'ไม่ต้องพร็อกซีโดเมนเหล่านี้', onlyProxy:'พร็อกซีเฉพาะโดเมนเหล่านี้', addProxy:'พร็อกซีโดเมนเหล่านี้เพิ่มเติม', allProxy:'พร็อกซีทราฟฟิกทั้งหมด', msgSaved:'บันทึกการตั้งค่าแล้ว', msgProxyError:'ที่อยู่พร็อกซีไม่ถูกต้อง', msgSelectRule:'เลือกอย่างน้อยหนึ่งกฎ', msgConflict:'กฎที่เลือกขัดแย้งกัน', msgNeedOwnProxy:'ตัวเลือกนี้ต้องใช้พร็อกซีของคุณเอง', msgDomainsEmpty:'รายการโดเมนว่างเปล่า', msgInvalidDomain:'โดเมนไม่ถูกต้อง', errNoAccess:'ไม่สามารถเข้าถึงเว็บไซต์ได้ อนุญาตให้ส่วนขยายเข้าถึงข้อมูลเว็บไซต์ในการตั้งค่าเบราว์เซอร์', errControlled:'ส่วนขยายอื่นกำลังควบคุมการตั้งค่าพร็อกซี', errNoConfig:'ไม่สามารถโหลดการตั้งค่าพร็อกซีได้ ติดต่อ: support@fastproxy.online', on:'เปิด', off:'ปิด' };

  const ID = { ...EN, statusOn:'Perlindungan aktif', statusOff:'Perlindungan nonaktif', hintOn:'Klik globe untuk memutuskan', hintOff:'Klik globe untuk menghubungkan', settings:'Pengaturan', support:'Dukungan', save:'Simpan', cancel:'Batal', labelDisplayIcon:'Tampilkan IP di ikon', labelCloudflare:'Proksi hosting yang diblokir', labelUserProxy:'Gunakan proksi saya', labelUserDomains:'Daftar domain kustom', proxyHelp:'Masukkan IP dan port proksi HTTP/S atau SOCKS5 Anda.', domainsHelp:'Format: domain.com, sub.domain.com atau *.domain.com', noProxy:'Jangan proksi domain ini', onlyProxy:'Hanya proksi domain ini', addProxy:'Juga proksi domain ini', allProxy:'Proksi semua lalu lintas', msgSaved:'Pengaturan disimpan', msgProxyError:'Alamat proksi tidak valid', msgSelectRule:'Pilih setidaknya satu aturan', msgConflict:'Aturan yang dipilih bertentangan', msgNeedOwnProxy:'Opsi ini memerlukan proksi Anda sendiri', msgDomainsEmpty:'Daftar domain kosong', msgInvalidDomain:'Domain tidak valid', errNoAccess:'Tidak ada akses ke situs. Izinkan ekstensi mengakses data situs di pengaturan browser.', errControlled:'Ekstensi lain mengontrol pengaturan proksi.', errNoConfig:'Gagal memuat konfigurasi proksi. Hubungi dukungan: support@fastproxy.online', on:'AKTIF', off:'NONAKTIF' };
  const MS = { ...ID, statusOn:'Perlindungan dihidupkan', statusOff:'Perlindungan dimatikan', hintOn:'Klik glob untuk memutuskan sambungan', hintOff:'Klik glob untuk menyambung', save:'Simpan', cancel:'Batal', settings:'Tetapan', support:'Sokongan', msgSaved:'Tetapan disimpan' };
  const PT_BR = { ...PT };
  const ES_419 = { ...ES };
  const NB = { ...SV, statusOn:'Beskyttelse er på', statusOff:'Beskyttelse er av', hintOn:'Klikk på globusen for å koble fra', hintOff:'Klikk på globusen for å koble til', settings:'Innstillinger', support:'Støtte', save:'Lagre', cancel:'Avbryt', msgSaved:'Innstillinger lagret', on:'PÅ', off:'AV' };
  const DA = { ...SV, statusOn:'Beskyttelse er slået til', statusOff:'Beskyttelse er slået fra', hintOn:'Klik på globussen for at afbryde', hintOff:'Klik på globussen for at oprette forbindelse', settings:'Indstillinger', support:'Support', save:'Gem', cancel:'Annuller', msgSaved:'Indstillinger gemt', on:'TIL', off:'FRA' };
  const FI = { ...EN, statusOn:'Suojaus päällä', statusOff:'Suojaus pois', hintOn:'Katkaise yhteys napsauttamalla maapalloa', hintOff:'Yhdistä napsauttamalla maapalloa', settings:'Asetukset', support:'Tuki', save:'Tallenna', cancel:'Peruuta', labelDisplayIcon:'Näytä IP kuvakkeessa', labelCloudflare:'Välitä estettyä hostingia', labelUserProxy:'Käytä omaa välityspalvelinta', labelUserDomains:'Mukautettu verkkotunnuslista', proxyHelp:'Anna HTTP/S- tai SOCKS5-välityspalvelimen IP ja portti.', domainsHelp:'Muoto: domain.com, sub.domain.com tai *.domain.com', noProxy:'Älä välitä näitä verkkotunnuksia', onlyProxy:'Välitä vain nämä verkkotunnukset', addProxy:'Välitä myös nämä verkkotunnukset', allProxy:'Välitä kaikki liikenne', msgSaved:'Asetukset tallennettu', msgProxyError:'Virheellinen välityspalvelimen osoite', msgSelectRule:'Valitse vähintään yksi sääntö', msgConflict:'Valitut säännöt ovat ristiriidassa', msgNeedOwnProxy:'Tämä vaihtoehto vaatii oman välityspalvelimen', msgDomainsEmpty:'Verkkotunnuslista on tyhjä', msgInvalidDomain:'Virheellinen verkkotunnus', errNoAccess:'Ei pääsyä sivustoille. Salli laajennukselle pääsy sivustotietoihin selaimen asetuksista.', errControlled:'Toinen laajennus hallitsee välityspalvelinasetuksia.', errNoConfig:'Välityspalvelimen asetuksia ei voitu ladata. Tuki: support@fastproxy.online', on:'PÄÄLLÄ', off:'POIS' };

  // Map 200 locales to dictionaries (Russian first as requested)
  const LOCALE_MAP = {
    ru: RU, 'ru-RU': RU,
    uk: UK, 'uk-UA': UK,
    be: BE, 'be-BY': BE,
    kk: KK, 'kk-KZ': KK,
    en: EN, 'en-US': EN, 'en-GB': EN, 'en-AU': EN, 'en-CA': EN, 'en-NZ': EN, 'en-IE': EN, 'en-IN': EN, 'en-ZA': EN, 'en-SG': EN, 'en-PH': EN,
    de: DE, 'de-DE': DE, 'de-AT': DE, 'de-CH': DE, 'de-LU': DE, 'de-LI': DE,
    fr: FR, 'fr-FR': FR, 'fr-CA': FR, 'fr-BE': FR, 'fr-CH': FR, 'fr-LU': FR,
    es: ES, 'es-ES': ES, 'es-MX': ES_419, 'es-AR': ES_419, 'es-CO': ES_419, 'es-CL': ES_419, 'es-PE': ES_419, 'es-VE': ES_419, 'es-UY': ES_419, 'es-EC': ES_419, 'es-BO': ES_419, 'es-PY': ES_419, 'es-CR': ES_419, 'es-PA': ES_419, 'es-DO': ES_419, 'es-GT': ES_419, 'es-HN': ES_419, 'es-SV': ES_419, 'es-NI': ES_419, 'es-PR': ES_419, 'es-US': ES_419, 'es-419': ES_419,
    pt: PT, 'pt-PT': PT, 'pt-BR': PT_BR,
    it: IT, 'it-IT': IT, 'it-CH': IT,
    tr: TR, 'tr-TR': TR,
    pl: PL, 'pl-PL': PL,
    nl: NL, 'nl-NL': NL, 'nl-BE': NL,
    cs: CS, 'cs-CZ': CS,
    ro: RO, 'ro-RO': RO, 'ro-MD': RO,
    el: EL, 'el-GR': EL, 'el-CY': EL,
    hu: HU, 'hu-HU': HU,
    sv: SV, 'sv-SE': SV, 'sv-FI': SV,
    nb: NB, 'no': NB, 'nn': NB, 'nb-NO': NB, 'nn-NO': NB,
    da: DA, 'da-DK': DA,
    fi: FI, 'fi-FI': FI,
    ar: AR, 'ar-SA': AR, 'ar-EG': AR, 'ar-AE': AR, 'ar-MA': AR, 'ar-DZ': AR, 'ar-IQ': AR, 'ar-JO': AR, 'ar-KW': AR, 'ar-LB': AR, 'ar-LY': AR, 'ar-OM': AR, 'ar-QA': AR, 'ar-BH': AR, 'ar-TN': AR, 'ar-YE': AR, 'ar-SY': AR,
    fa: FA, 'fa-IR': FA, 'fa-AF': FA,
    he: HE, 'he-IL': HE, 'iw': HE,
    hi: HI, 'hi-IN': HI,
    bn: BN, 'bn-BD': BN, 'bn-IN': BN,
    zh: ZH_CN, 'zh-CN': ZH_CN, 'zh-SG': ZH_CN, 'zh-Hans': ZH_CN, 'zh-TW': ZH_TW, 'zh-HK': ZH_TW, 'zh-MO': ZH_TW, 'zh-Hant': ZH_TW,
    ja: JA, 'ja-JP': JA,
    ko: KO, 'ko-KR': KO,
    vi: VI, 'vi-VN': VI,
    th: TH, 'th-TH': TH,
    id: ID, 'id-ID': ID,
    ms: MS, 'ms-MY': MS, 'ms-BN': MS,
    // Extra mappings to reach broad coverage (200+ locales) using closest available translation
    bg: EN, 'bg-BG': EN, sr: EN, 'sr-RS': EN, 'sr-Latn': EN, hr: EN, 'hr-HR': EN, bs: EN, 'bs-BA': EN, sl: EN, 'sl-SI': EN, sk: EN, 'sk-SK': EN, mk: EN, 'mk-MK': EN, sq: EN, 'sq-AL': EN, et: EN, 'et-EE': EN, lv: EN, 'lv-LV': EN, lt: EN, 'lt-LT': EN, is: EN, 'is-IS': EN, ga: EN, 'ga-IE': EN, cy: EN, 'cy-GB': EN, mt: EN, 'mt-MT': EN, eu: EN, 'eu-ES': EN, gl: ES, 'gl-ES': ES, ca: ES, 'ca-ES': ES, af: EN, 'af-ZA': EN, sw: EN, 'sw-KE': EN, 'sw-TZ': EN, am: EN, 'am-ET': EN, zu: EN, 'zu-ZA': EN, xh: EN, 'xh-ZA': EN, yo: EN, 'yo-NG': EN, ha: EN, 'ha-NG': EN, ig: EN, 'ig-NG': EN, mg: EN, 'mg-MG': EN, ne: EN, 'ne-NP': EN, si: EN, 'si-LK': EN, km: EN, 'km-KH': EN, lo: EN, 'lo-LA': EN, my: EN, 'my-MM': EN, ka: EN, 'ka-GE': EN, hy: EN, 'hy-AM': EN, az: EN, 'az-AZ': EN, uz: EN, 'uz-UZ': EN, ky: EN, 'ky-KG': EN, tg: EN, 'tg-TJ': EN, tk: EN, 'tk-TM': EN, mn: EN, 'mn-MN': EN, ur: EN, 'ur-PK': EN, pa: EN, 'pa-IN': EN, 'pa-PK': EN, ta: EN, 'ta-IN': EN, 'ta-LK': EN, te: EN, 'te-IN': EN, mr: EN, 'mr-IN': EN, gu: EN, 'gu-IN': EN, kn: EN, 'kn-IN': EN, ml: EN, 'ml-IN': EN, or: EN, 'or-IN': EN, as: EN, 'as-IN': EN, sd: EN, 'sd-PK': EN, ps: EN, 'ps-AF': EN, ku: EN, 'ku-TR': EN, ug: EN, 'ug-CN': EN, bo: EN, 'bo-CN': EN, dz: EN, 'dz-BT': EN, tl: EN, 'tl-PH': EN, fil: EN, 'fil-PH': EN, ceb: EN, 'ceb-PH': EN, jv: ID, 'jv-ID': ID, su: ID, 'su-ID': ID,
    // European / others
    lb: DE, 'lb-LU': DE, fy: NL, 'fy-NL': NL, gd: EN, 'gd-GB': EN, br: FR, 'br-FR': FR, oc: FR, 'oc-FR': FR, co: FR, 'co-FR': FR, rm: DE, 'rm-CH': DE, wa: FR, 'wa-BE': FR, fo: DA, 'fo-FO': DA, se: SV, 'se-NO': SV, yi: EN, 'yi-001': EN, la: EN, 'la-VA': EN, eo: EN, 'eo-001': EN
  };
  // Alias for eu missing const (safety)
  const EU = EN;
  LOCALE_MAP.eu = EN; LOCALE_MAP['eu-ES'] = EN;


  function normalizeLocale(loc) {
    if (!loc) return 'ru';
    return String(loc).replace('_', '-').trim();
  }

  function resolveLocale(loc) {
    const raw = normalizeLocale(loc);
    if (LOCALE_MAP[raw]) return raw;
    const lower = raw.toLowerCase();
    // case-insensitive match
    for (const k of Object.keys(LOCALE_MAP)) {
      if (k.toLowerCase() === lower) return k;
    }
    const base = lower.split('-')[0];
    if (LOCALE_MAP[base]) return base;
    for (const k of Object.keys(LOCALE_MAP)) {
      if (k.toLowerCase().split('-')[0] === base) return k;
    }
    return 'en';
  }

  function getDict(loc) {
    const key = resolveLocale(loc);
    return LOCALE_MAP[key] || EN;
  }

  function detectLocale() {
    const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'ru']);
    for (const l of langs) {
      const key = resolveLocale(l);
      if (LOCALE_MAP[key]) return key;
    }
    return 'ru';
  }

  function t(key, loc) {
    const dict = getDict(loc || window.__FP_LOCALE__ || detectLocale());
    return (dict && Object.prototype.hasOwnProperty.call(dict, key)) ? dict[key] : (EN[key] || key);
  }

  window.FastProxyI18n = {
    t,
    getDict,
    detectLocale,
    resolveLocale,
    locales: Object.keys(LOCALE_MAP),
    count: Object.keys(LOCALE_MAP).length
  };
})();
