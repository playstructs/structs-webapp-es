# Glosario — Spanish game vocabulary

One word per idea, everywhere: in `strings/`, `copy/`, the Journal
(`public/data/journal/es/`) and `runtime/terms.json` (struct-type data:
classes, weapons, abilities), which this page agrees with.

## Voice

- Neutral Spanish that reads naturally in Latin America and in Spain: `tú`
  (never `vos`, never `vosotros`: a group is `ustedes`), and words both sides
  use: `pantalla`, `archivo`, `dispositivo` (not `celular` or `móvil`, not
  `computadora` or `ordenador`), `cuenta regresiva` (not `cuenta atrás`). No
  `coger`, `vale`, `chévere`.
- Players are strategy gamers, not crypto users. The chain stays out of sight:
  no blockchain, cartera, billetera, token, transacción, gas or firma where a
  game word does the job (see the table). webapp's English is mostly game
  words already.
- Narration, help text and system messages: clear and direct, addressing the
  player as `tú`, with the `tú` imperative (`Toca`, `Selecciona`, `Confirma`,
  `Mantén pulsado`).
- HR Bot and corporate callers: polite, a little stiff and cheerful, like
  corporate HR speak (`Estimado Comandante`, `Te damos la bienvenida`,
  `integrante del personal`). Keep the jokes: the dry corporate humour of the
  English is the point, so translate the joke, not the words.
- Buttons, tabs and menu items: infinitive or a short noun (`Confirmar`,
  `Cancelar`, `Atacar`, `Perfil`).
- Capitalisation: Spanish capitalises the first word of a title or button and
  proper nouns only (`Arma secundaria` would be normal Spanish), but game terms
  that webapp capitalises as named things keep their capitals in every
  position (`Materia Alfa`, `Escudo Planetario`, `Nave de Mando`). All-caps
  stays all-caps.
- The player's gender is unknown. Prefer forms that need none: `Te damos la
  bienvenida`, not `Bienvenido`; `Comandante`; `tu cuenta`; `integrante`, not
  `empleado`. Where a noun must be chosen, the generic `jugador` is fine.
- Spanish runs about a quarter longer than English and the UI is narrow, set
  in wide pixel fonts. Choose the shorter of two good words for buttons, tabs,
  badges and stat labels.
- Questions and exclamations open with `¿` and `¡`.
- Counts: exact replacement can't choose a singular or a plural, so write a
  label and a value (`Miembros: ${memberCount}`), or handle the plural in the
  key when the English does.
- Lists join with `y` and no comma before it: `A, B y C`.
- Numbers keep webapp's form, as Mexico and most of Latin America write them:
  a comma groups thousands and a point marks decimals (`1,075`, `6.3k`).
- Time left keeps webapp's letters, which Spanish can read: `4D 23H 16M`.
- Numbers, units and ids stay as they are: `W`, `kW`, `g`, `kg`, `PID`, `#`,
  `1-42`.
- Characters: Spanish letters and `¿ ¡ — – … “ ” ‘ ’ º ª °` are drawn for
  webapp's pixel fonts (`art/fonts.py`). Nothing else: no `« »`, no `·`, no
  `€`. The audit reports any other character.

## Words

| English | Español |
|---|---|
| Structs (the game) | Structs (a name; the interface is estructs.net) |
| Struct (a unit or building) | Estructura (feminine: `Estructura destruida`) |
| Structs (the machine race, in the lore) | Estructuras, capitalised |
| Player | Jugador |
| Commander | Comandante |
| Guild | Gremio |
| Guild member | Miembro del gremio |
| Member Roster | Lista de Miembros |
| Corporation, Corp | Corporación (names such as SN Corp stay) |
| Employee | Integrante (del personal) |
| HR Bot | Bot de RR. HH. |
| Planet | Planeta |
| Planetary Beacon | Baliza Planetaria |
| Planetary Shield | Escudo Planetario |
| Shield | Escudo |
| Planetary Defense | Defensa Planetaria |
| Planetary Struct / Fleet Struct | Estructura Planetaria / Estructura de Flota |
| Fleet | Flota |
| On station / away | En posición / En misión |
| Raid | Incursión |
| Raider / Defender | Asaltante / Defensor |
| Pirate | Pirata |
| Attack / Defend / Move | Atacar / Defender / Mover (nouns: Ataque / Defensa / Movimiento) |
| Primary / Secondary Weapon | Arma Principal / Arma Secundaria |
| Counter-Attack | Contraataque |
| Block | Bloquear, Bloqueo |
| Stealth (Mode) | Sigilo, Modo Sigilo |
| Evade | Evadir, Evasión |
| Target | Blanco (never `Objetivo`, which is an Objective) |
| Battleground | Campo de Batalla |
| Ambit: Space / Air / Land / Water | Espacio / Aire / Tierra / Agua |
| Tile (a map square) / Slot | Casilla / Ranura |
| Deploy, Deployed | Desplegar, Despliegue, Desplegada |
| Build | Construir, Construcción |
| Mine / Mining / Extract | Extraer / Extracción |
| Refine / Refining | Refinar / Refinado |
| Alpha Matter | Materia Alfa |
| Alpha (amount) | Alfa |
| Alpha Ore, Ore | Mineral Alfa, Mineral |
| Energy | Energía |
| Power, Watts | Potencia, W |
| Capacity / Load | Capacidad / Consumo |
| Charge | Carga |
| Battery, Battery Cost | Batería, Coste de Batería |
| Online / Offline (a struct) | Activa / Inactiva |
| Activate / Deactivate | Activar / Desactivar |
| Destroyed | Destruida (a struct), Destruido |
| Reactor | Reactor |
| Substation | Subestación |
| Infuse / Infusion | Infundir / Infusión |
| Defuse | Retirar Infusión, Retirada |
| Consume Alpha | Consumir Alfa |
| Generator | Generador |
| Transfer, Send (alpha) | Transferir, Enviar, Transferencia |
| Recipient | Destinatario |
| Transaction History | Historial |
| Username, Display Name | Nombre de usuario |
| Player ID (PID) | ID de Jugador |
| Profile | Perfil |
| Account | Cuenta |
| Device | Dispositivo |
| Activate a device, activation code | Activar dispositivo, código de activación |
| Approve | Aprobar |
| Recovery Key | Clave de Recuperación |
| Log in / Log out | Iniciar sesión / Cerrar sesión (short: Entrar / Salir) |
| Stay Logged In | Mantener sesión |
| Sign up, New Player | Nuevo Jugador |
| Returning Player | Ya Tengo Cuenta |
| Orientation, Employee Orientation | Inducción, Inducción de Personal |
| Combat Training (tutorial) | Entrenamiento de Combate |
| Scan | Escanear, Escaneo |
| Victory / Defeat | Victoria / Derrota |
| Loading | Cargando |
| Confirm / Cancel / Back / Close | Confirmar / Cancelar / Volver / Cerrar |
| Dismiss | Descartar |
| Settings | Ajustes |
| Directory | Directorio |
| Leaderboard | Clasificación |
| Task, Executing | Tarea, En ejecución |
| Signal Jamming | Interferencia de Señal |
| Smart / Ballistic Weapon | Arma Inteligente / Balística |
| Gatling / Missile / Torpedo / Cannon | Gatling / Misil / Torpedo / Cañón |
| Damage (DMG) | Daño |
| Health (HP) | Integridad |
| Secure / Vulnerable / Breached (shield) | Seguro / Vulnerable / Perforado |
| Breach, Breach Countdown | Brecha, Cuenta regresiva de brecha |
| Ore Reserves | Reservas de Mineral |
| Inspect (long-press), Press-and-hold | Inspeccionar, Mantener pulsado |
| Alpha Base | Base Alfa |
| Cooldown | Enfriamiento |
| Commission | Comisión |
| Name Redacted, [REDACTED] | Nombre Censurado, [CENSURADO] |
| Account address, wallet address | Dirección de la cuenta |
| Non-Player Address | Dirección sin Jugador |
| Transfer Assets (permission) | Transferir Recursos |
| Account Management (permission) | Gestión de Dispositivos |
| Signing paused | Envío de órdenes en pausa |
| Device seal | Sello del Dispositivo |
| Confirmed on chain | Transferencia confirmada, Cambio confirmado |
| Transaction (shown to a player) | Transferencia (`órdenes` where it means queued actions) |
| Structs Conglomerate | Conglomerado Structs |
| Alpha Star Council | Consejo de la Estrella Alfa |
| Synthetic Resources Officer | Oficial de Recursos Sintéticos |
| Galactic Codex, Codex | Códice Galáctico, Códice |
| Journal | Diario |
| How to Play | Cómo Jugar |
| Performance Review | Evaluación de Desempeño |
| Performance Objective, Objective, Objectives | Objetivo de Desempeño, Objetivo, Objetivos |
| New Objective / Objective complete | Nuevo Objetivo / Objetivo completado |
| Performance Improvement Plan | Plan de Mejora del Desempeño |
| Quota | Cuota |
| Unlocked | Desbloqueado |
| Unread, [NEW] | Sin leer, [NUEVO] |
| Shadowy Figure | Figura Sombría |
| Hoag (System) / Trydor | Hoag (Sistema) / Trydor |
| Play Structs, Play Now | Jugar a Structs, Jugar ahora |
| Sector (galactic) | Sector (`Sector 044`) |
| Sector Blitz (the event) | Blitz Sectorial; Operation: Sector Blitz → Operación Blitz Sectorial |
| Influence Points (IP) | Puntos de Influencia (PI) |
| King of the Hill Bonus, KOTH Bonus | Bonificación Rey de la Colina, Bonificación RdC |
| Event Rules / Event Results | Reglas del Evento / Resultados del Evento |
| Guild / Player Leaderboard | Clasificación de Gremios / de Jugadores |
| Scoring, Score | Puntuación |
| Rival (guild) | Rival |
| Offensive Raid | Incursión Ofensiva |
| Under Attack | Bajo Ataque |
| Winning Guild / No Winner | Gremio Ganador / Sin Ganador |
| Remaining (time) | Restante |
| 1st, 2nd (places) | 1.º, 2.º; Second Place → Segundo Lugar |
| Ore Mined | Mineral Extraído |
| Energy Usage, Energy Supply | Consumo de Energía, Suministro de Energía |
| Power Generation | Potencia Generada |
| Net power | Potencia neta |
| N/A | N/D |
| Tutorial | tutorial (`Iniciar tutorial`, `Omitir tutorial`) |
| Spectate, Spectating | Mirar, Observando |
| Employee Record | Expediente de Personal |
| Performance Grade | Calificación de Desempeño |
| Trainee, junior | Recluta |
| Command Post | Puesto de Mando |
| Main Menu | Menú Principal |
| Rail Gun | Cañón de Riel |
| Armour Piercing / Ablative Armour | Antiblindaje / Blindaje Ablativo |
| Bypass | Sortear |
| Action Bar, Action Button | Barra de Acciones, Botón de Acción |
| Disabled (no energy) / Deactivated | Inhabilitada / Desactivada |
| Example: / Note: | Ejemplo: / Nota: |
| ASC (Alpha Star Council) | CEA |
| Alpha Drive / Alpha Relay (Web) | Impulsor Alfa / Relé Alfa (Red de Relés Alfa) |
| Space Distortion Field / Shell / Drive | Campo (CDE) / Envoltura (EDE) / Impulsor de Distorsión Espacial |
| Kinetic Shield | Escudo Cinético |
| FTL | superlumínico |

## Struct names

The same as `runtime/terms.json`. Model names (Spearpoint, Rolling Thunder,
Leviathan, …) and model numbers (ST-21, LV-2, CT-C, …) stay in English.

| English | Español |
|---|---|
| Command Ship | Nave de Mando |
| Battleship | Acorazado |
| Starfighter | Caza Estelar |
| Frigate | Fragata |
| Pursuit Fighter | Caza de Persecución |
| Stealth Bomber | Bombardero Furtivo |
| High Altitude Interceptor | Interceptor de Gran Altitud |
| Mobile Artillery | Artillería Móvil |
| Tank | Tanque |
| SAM Launcher | Lanzador SAM |
| Cruiser | Crucero |
| Destroyer | Destructor |
| Submersible | Sumergible |
| Ore Extractor, Extractor | Extractor de Mineral, Extractor |
| Ore Refinery, Refinery | Refinería de Mineral, Refinería |
| Orbital Shield Generator | Generador de Escudo Orbital |
| Jamming Satellite | Satélite de Interferencia |
| Ore Bunker | Búnker de Mineral |
| Planetary Defense Cannon | Cañón de Defensa Planetaria |
| Field Generator | Generador de Campo |
| Continental Power Plant | Central Eléctrica Continental |
| World Engine | Motor Mundial |
