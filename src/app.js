(function(){
'use strict';
var $=function(s){return document.querySelector(s);},PI=Math.PI;
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function uid(p){return (p||'x')+Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
function clone(o){return JSON.parse(JSON.stringify(o));}
function num(v,d){v=Number(v);return isFinite(v)?v:d;}
function fmt(n){var v=Math.round(n*10)/10;return Math.abs(v-Math.round(v))<0.05?String(Math.round(v)):v.toFixed(1);}
function kg(m){return m>=0.1?m.toFixed(2)+' kg':(m>0?fmt(m*1000)+' g':'0 g');}

/* ================= i18n ================= */
var L={
tagline:['סטודיו לקונפיגורציית רכיבים','Component layout studio'],project:['פרויקט','Project'],example:['נתוני דוגמה','Example data'],
projName:['שם הפרויקט','Project name'],newProj:['פרויקט חדש','New project'],exportProj:['שמור קובץ פרויקט','Save project file'],importProj:['פתח קובץ פרויקט','Open project file'],delProj:['מחק','Delete'],
refTitle:['נקודת ייחוס לאיזון','Balance reference point'],refLabel:['שם הנקודה (למשל: ציר גלגלים, מרכז רוטורים)','Name (e.g. wheel axle, rotor centre)'],refX:['X, מ"מ','X, mm'],refZ:['Z, מ"מ','Z, mm'],
tol:['סטייה מותרת של מרכז הכובד, מ"מ (החלטה שלך)','Allowed centre-of-gravity offset, mm (your call)'],
refNote:['אם רכיב מסומן בכלל "מגדיר נקודת ייחוס", הנקודה מחושבת מהמיקום שלו ולא מהמספרים כאן.','If a part carries the rule "defines the reference point", the point is taken from its position instead of these numbers.'],
files:['קבצי תלת-ממד','3D files'],dropTitle:['גרור לכאן קבצים, או לחץ לבחירה','Drop files here, or click to choose'],dropSub:['STL · OBJ · STEP, אפשר כמה קבצים יחד','STL · OBJ · STEP, several at once'],
shSettings:['הגדרות המעטפת הנבחרת','Selected shell settings'],name:['שם','Name'],units:['יחידות בקובץ','File units'],upAxis:['ציר עליון','Up axis'],turn:['סיבוב','Turn'],under:['גובה מעל הרצפה, מ"מ','Height above floor, mm'],
kind:['סוג המודל','Model type'],kindHollow:['חלול (דפנות עם עובי)','Hollow (walls with thickness)'],kindSolid:['מלא (נפח אטום)','Solid volume'],removeShell:['הסר מעטפת','Remove shell'],
parts:['רכיבים','Parts'],openTable:['טבלת רכיבים','Parts table'],ruleBank:['בנק כללים','Rule bank'],
vFront:['חזית','Front'],vSide:['צד','Side'],vTop:['מבט על','Top'],undo:['בטל','Undo'],redo:['בצע שוב','Redo'],auto:['סידור אוטומטי','Auto-arrange'],exportPng:['ייצוא / הדפסה A4','Export / print A4'],
shell:['מעטפת','Shell'],mGlass:['זכוכית','Glass'],mCut:['חתך','Cutaway'],mSolid:['אטום','Solid'],mOff:['כבוי','Off'],mDetail:['מודל','Model'],mBlock:['בלוקים','Blocks'],
labels:['תוויות','Labels'],grid:['הצמדה 5 מ"מ','Snap 5 mm'],magnet:['מגנט','Magnet'],
hint:['גרור רכיב כדי להזיז · Shift+גרירה למעלה/למטה · R סיבוב · Del חזרה לרשימה · גרירת רקע מסובבת את המבט','Drag a part to move · Shift-drag up/down · R rotate · Del back to list · drag empty space to orbit'],
cogTitle:['מרכז כובד מנקודת הייחוס','Centre of gravity from reference'],fill:['מסה משתנה','Variable mass'],full:['מלא','Full'],empty:['ריק','Empty'],
mass:['מסה שהונחה','Mass placed'],placed:['רכיבים שהונחו','Parts placed'],collisions:['התנגשויות','Collisions'],outside:['מחוץ למעטפת','Outside shell'],issues:['בדיקות','Checks'],
saved:['קונפיגורציות שמורות','Saved configurations'],save:['שמור','Save'],emptyLayout:['סידור ריק','Empty layout'],
tableTitle:['טבלת רכיבים','Parts table'],template:['הורד תבנית Excel','Download Excel template'],importTable:['ייבוא Excel / CSV','Import Excel / CSV'],paste:['הדבקה מגיליון','Paste from sheet'],addRow:['+ שורה','+ Row'],done:['סיום','Done'],
tableNote:['מידות במ"מ, מסה בק"ג. X = אורך, Y = גובה, Z = רוחב. בעמודת "מקור" כתוב מאיפה הנתון, כדי לדעת מה מדוד ומה הערכה.','Sizes in mm, mass in kg. X = length, Y = height, Z = width. Use "Source" to record where each number came from.'],
pasteGo:['הוסף שורות','Add rows'],replaceAll:['להחליף את הטבלה הקיימת','Replace the current table'],
fileTitle:['מה כל קובץ?','What is each file?'],fileNote:['לכל קובץ בחר אם הוא מעטפת חיצונית או מודל של רכיב מהטבלה. ההתאמה לרכיב נעשתה לפי שם הקובץ, בדוק אותה.','For each file choose whether it is an outer shell or the model of a part from the table. Matches were guessed from file names, check them.'],
cancel:['ביטול','Cancel'],addFiles:['הוסף','Add'],confirm:['אישור','Confirm'],close:['סגור','Close'],
imgNote:['אם ההורדה לא התחילה: לחיצה ימנית על התמונה ושמירה.','If the download did not start: right-click the image and save it.'],
newRule:['כלל חדש','New rule'],ruleName:['שם הכלל','Rule name'],ruleDesc:['הסבר','Explanation'],ruleBase:['איך לבדוק אותו','How to check it'],ruleDist:['מרחק ברירת מחדל, מ"מ','Default distance, mm'],addRule:['הוסף לבנק','Add to bank'],
fRole:['תפקיד','Role'],fShell:['מעטפת חיצונית','Outer shell'],fPart:['מודל לרכיב','Model for part'],fFile:['קובץ','File'],fStatus:['מצב','Status'],
cId:['מזהה','ID'],cName:['שם','Name'],cNameEn:['שם באנגלית (STEP)','English name (STEP)'],nameEnTip:['השם שייכנס לקובצי STEP. אם ריק, האתר מתרגם לבד (הטקסט האפור)','Name used in STEP files. If empty, the site translates it (grey text)'],cModel:['דגם','Model'],cCat:['קטגוריה','Category'],cQty:['כמות','Qty'],cX:['X אורך','X length'],cY:['Y גובה','Y height'],cZ:['Z רוחב','Z width'],cMass:['מסה ק"ג','Mass kg'],cMassE:['מסה ריק ק"ג','Empty mass kg'],cShape:['צורה','Shape'],cRules:['כללים','Rules'],cNotes:['הערות','Notes'],cSrc:['מקור הנתון','Source'],
shBox:['תיבה','Box'],shCylX:['גליל לאורך X','Cylinder along X'],shCylY:['גליל לאורך Y','Cylinder along Y'],shCylZ:['גליל לאורך Z','Cylinder along Z'],
selPart:['רכיב נבחר','Selected part'],selEmpty:['לחץ על רכיב בתצוגה או ברשימה כדי לראות מידות, מסה, כללים ולמה הוא יושב איפה שהוא יושב.','Click a part in the view or the list to see its size, mass, rules and why it sits where it does.'],
place:['הנח במודל','Place in model'],back:['חזרה לרשימה','Back to list'],lock:['נעל','Lock'],unlock:['שחרר','Unlock'],turnA:['סובב ','Turn '],skipShell:['לדלג על בדיקת המעטפת לרכיב הזה (רכיב חיצוני בכוונה)','Skip the shell check for this part (external on purpose)'],
size:['מידות','Size'],weight:['מסה','Mass'],group:['קטגוריה','Category'],logic:['היגיון המיקום','Placement logic'],manual:['לבדיקה ידנית','Check by hand'],editRules:['ערוך כללים','Edit rules'],
none:['אין','None'],noParts:['עוד אין רכיבים. פתח את טבלת הרכיבים כדי להוסיף.','No parts yet. Open the parts table to add some.'],noShell:['עוד אין מעטפת. אפשר לעבוד גם בלעדיה.','No shell yet. You can work without one.'],
noCog:['הנח רכיבים כדי לראות איפה יושב המשקל.','Place parts to see where the weight sits.'],
balOk:['מרכז הכובד בתוך הסטייה המותרת.','The centre of gravity is within the allowed offset.'],balOff:['מרכז הכובד חורג מהסטייה המותרת. הזז רכיבים כבדים לכיוון נקודת הייחוס.','The centre of gravity is outside the allowed offset. Move heavy parts toward the reference point.'],
height:['גובה','Height'],dirX:['בציר X','along X'],dirZ:['בציר Z','along Z'],
and:[' ו-',' and '],theShell:['המעטפת','the shell'],isOut:[' מחוץ למעטפת',' is outside the shell'],
locSaved:['נשמר בדפדפן הזה. כדי לעבור מחשב: "שמור קובץ פרויקט".','Saved in this browser. To move to another computer use "Save project file".'],
remSaved:['נשמר בחשבון שלך, כולל במחשבים אחרים.','Saved to your account, across your devices.'],
remPartial:['נשמר בחשבון שלך. קבצי תלת-ממד גדולים נשארים רק בדפדפן הזה.','Saved to your account. Large 3D files stay in this browser only.'],
tSaved:['נשמר','Saved'],tStep:['טוען את קורא ה-STEP, זה יכול לקחת חצי דקה…','Loading the STEP reader, this can take half a minute…'],tStepFail:['לא ניתן לקרוא STEP כאן. ייצא את הקובץ ל-STL מתוכנת ה-CAD.','STEP cannot be read here. Export the file to STL from your CAD program.'],
tBad:['קובץ לא נקרא: ','Could not read: '],tXt:['קובצי X_T לא נתמכים. ייצא ל-STEP או STL.','X_T files are not supported. Export to STEP or STL.'],tLocked:['הרכיב נעול. שחרר אותו בלוח מימין.','This part is locked. Unlock it in the right panel.'],
tAuto:['סודרו {a} רכיבים. {b} לא נמצא להם מקום.','{a} parts arranged. {b} could not be placed.'],tRows:['נוספו {a} שורות','{a} rows added'],tNoRows:['לא נמצאו שורות. ודא ששורת הכותרות תואמת לתבנית.','No rows found. Make sure the header row matches the template.'],
qDelProj:['למחוק את הפרויקט "{a}" וכל מה שבתוכו?','Delete project "{a}" and everything in it?'],qDelCfg:['למחוק את הקונפיגורציה "{a}"?','Delete configuration "{a}"?'],
load:['טען','Load'],del:['מחק','Delete'],cfg:['קונפיגורציה','Configuration'],exName:['פרויקט לדוגמה','Example project'],
whyDefault:['הוצב במקום הפנוי שמשאיר את מרכז הכובד הכי קרוב לנקודת הייחוס.','Placed in the free spot that keeps the centre of gravity closest to the reference point.'],
whyRules:['הוצב לפי הכללים: ','Placed by the rules: '],target:['ביחס ל','Relative to'],dist:['מ"מ','mm'],forPart:['כללים לרכיב: ','Rules for part: '],bankOnly:['כל הכללים הזמינים. כדי לשייך כלל לרכיב, פתח את הבנק מתוך טבלת הרכיבים או מהרכיב הנבחר.','All available rules. To assign a rule to a part, open the bank from the parts table or from the selected part.'],
custom:['כלל שלי','My rule'],links:['חיבורים','Connections'],k_mech:['מכני','mechanical'],mode:['אופן','How'],m_cable:['כבל או צינור גמיש','flexible cable or hose'],m_rigid:['צינור קשיח, קו ישר','rigid, straight'],m_via:['דרך נקודה','through a point'],m_beside:['לצד (נוגע בדופן)','beside (touches its side)'],m_axis:['על אותו ציר','on the same axis'],m_inside:['בתוך (בתוך הקופסה)','inside (in the box)'],w_sticksOut:['בולט מחוץ לרכיב המכיל','sticks out of the container'],shRole:['תפקיד המודל','Model role'],roleShell:['מעטפת חיצונית (הרכיבים בפנים)','Outer shell (parts inside)'],roleFrame:['שלד מרכזי (הרכיבים מולבשים עליו)','Central frame (parts mount on it)'],shMass:['משקל המודל (ק"ג)','Model mass (kg)'],shPart:['שורת השלד בטבלה','Frame row in the table'],noneOpt:['אף אחת','None'],frameModel:['מוצג כמודל השלד','shown as the frame model'],tFrameRow:['השורה הזאת היא השלד ומוצגת כמודל. לחיצה כפולה לעריכה.','This row is the frame and is shown as the model. Double-click to edit.'],massFromRow:['משקל מהשורה בטבלה: {a}','Mass from the table row: {a}'],dblEdit:['לחיצה כפולה: פרטי הרכיב והחיבורים','Double-click: part details and connections'],editPart:['פרטי הרכיב והחיבורים','Part details and connections'],pmLinks:['החיבורים של הרכיב','This part\'s connections'],pmNoLinks:['אין חיבורים לרכיב הזה.','No connections for this part.'],pmRulesHint:['כללים בקוד, מופרדים ב־; (למשל link:box_1554s:2:mech:inside). שינוי כאן מעדכן את הטבלה.','Rules as codes, separated by ; (e.g. link:box_1554s:2:mech:inside). Changes here update the table.'],tBadRules:['לא זוהו: {a}. הכללים לא נשמרו.','Not recognised: {a}. Rules not saved.'],snap:['הצמד חיבורים','Snap connections'],snapOne:['הצמד','Snap'],tSnap:['הוצמדו {a} חיבורים. עדיין חורגים: {b}.','Snapped {a} connections. Still failing: {b}.'],tSnapNone:['אין חיבור חורג להצמדה','No failing connection to snap'],behave:['התנהגות','Behaviour'],hideShow:['הצג / הסתר','Hide / show'],vPts:['נקודות על השלדה ושמותיהן','Points on the frame + names'],vLtags:['אורכי חיבורים','Connection lengths'],vMarks:['מרכז כובד ונקודת ייחוס','Centre of gravity + reference'],vFloor:['רצפה (רשת)','Floor grid'],hideAll:['הסתר את כל ההערות','Hide all annotations'],showAll:['הצג את כל ההערות','Show all annotations'],catAll:['פרוס / קפל הכל','Expand / collapse all'],rotT:['סיבוב (מעלות)','Rotation (degrees)'],rotStep:['צעד','Step'],ledNone:['אין מה לבדוק','Nothing to check'],ledOk:['הכל תקין','All good'],ledWarn:['יש דברים לשים לב אליהם','Things to look at'],ledBad:['יש בעיות','Problems'],whyMount:['יושב לפי החיבור המכני: ','Sits by its mechanical connection: '],tTryFrame:['המודל מוגדר כקופסה סגורה. אם זו שלדה, בחר "שלדה" בהגדרות המודל.','The model is set as a closed box. If it is a frame, choose "frame" in the model settings.'],m_at:['בדיוק על הנקודה','exactly on the point'],mWhere:['איפה הוא יושב','Where it sits'],mCableT:['סוג הכבל','Cable type'],limGap:['מרווח מותר (מ"מ)','Allowed gap (mm)'],limLen:['אורך מרבי (מ"מ)','Max length (mm)'],onlyLinked:['רק מחוברים','Connected only'],tOnlyOn:['מוצגים רק רכיבים שיש להם חיבור. רכיב שמחברים מופיע ונצמד לבד.','Only parts with a connection are shown. A part you connect appears and snaps by itself.'],tOnlyOff:['כל הרכיבים זמינים להצבה','All parts available to place'],tShown:['נוספו לתלת-ממד: {a}. הוסתרו: {b}.','Added to 3D: {a}. Hidden: {b}.'],pageGraph:['גרף חיבורים','Connection graph'],pageSketch:['סקיצה 2D','2D sketch'],skPull:['קבל מהתלת־ממד','Take from 3D'],skSend:['העבר לתלת־ממד ←','Send to 3D →'],skLock:['נעל את המיקומים בתלת־ממד','Lock the positions in 3D'],skGhostB:['הצג מוסתרים במקווקו','Show hidden dashed'],skFitB:['התאם גודל','Fit'],skClearB:['נקה סקיצה','Clear sketch'],skQClear:['להוציא את כל הרכיבים מהסקיצה?','Take all parts out of the sketch?'],skBack:['החזר לבנק','Back to bank'],skAllIn:['כל הרכיבים בסקיצה','All parts are in the sketch'],skHint:['גרור רכיב מהבנק אל אחד ההיטלים. כל היטל מזיז רק את שני הצירים שהוא מראה, וכולם מתעדכנים יחד. גלגלת = זום, גרירת רקע = הזזת התצוגה.','Drag a part from the bank onto a view. Each view moves only the two axes it shows; all update together. Wheel = zoom, drag the background = pan.'],skScaled:['מוקטן כדי להיכנס לבנק','shrunk to fit the bank'],skBankT:['בנק רכיבים זמינים','Available parts bank'],skBankHint:['גרור אל אחד ההיטלים · גרור לכאן כדי להוציא','Drag onto a view · drag here to take out'],skZoomT:['זום','Zoom'],cfgIn:['ייבא קונפיגורציות מקובץ','Import configurations from a file'],cfgInHint:['כדי לשתף: "ייצא" בכרטיס הפרויקט יוצר קובץ. מי שמקבל אותו פותח אותו ב"ייבא" כפרויקט נפרד משלו, ומחזיר לך קובץ. כאן מוסיפים את הקונפיגורציות שלו לפרויקט שלך בלי לגעת בשלך.','To share: "Export" on the project card makes a file. The other person opens it with "Import" as their own separate project and sends you a file back. Here you add their configurations to your project without touching yours.'],tCfgIn:['נוספו {a} קונפיגורציות מ{b}','{a} configurations added from {b}'],tCfgMiss:['{a} רכיבים בקובץ לא קיימים בפרויקט הזה ודולגו','{a} parts in the file are not in this project and were skipped'],skModeB:['בלוקים','Blocks'],skModeD:['קבצי STEP','STEP models'],skColCat:['צבע לפי קטגוריה','Colour by category'],skColPart:['צבע לכל רכיב','Colour per part'],skLegendT:['מקרא','Legend'],skWhyT:['למה הקונפיגורציה הזו עדיפה','Why this configuration'],skTitleL:['כותרת הדף','Sheet title'],skNoteL:['הסבר: למה הקונפיגורציה הזו עדיפה','Explanation: why this configuration is better'],skA4B:['ייצא תמונה A4','Export A4 image'],skSheetT:['דף להדפסה','Print sheet'],skScaleT:['קנה מידה בהדפסה A4','Scale printed on A4'],prOpenB:['הכן דף להדפסה (A4) ←','Prepare print sheet (A4) →'],prHead:['דף להדפסה · A4 לאורך','Print sheet · A4 portrait'],prPersp:['איזומטרי','Isometric'],prScale:['קנ"מ בהדפסה','print scale'],prHelp:['גרור בתוך היטל כדי להזיז אותו, גלגלת = זום לכיוון הסמן, עד פי 300 (שלושת ההיטלים באותו קנה מידה). באיזומטרי: גרירה מסובבת, Shift + גרירה מזיזה, גלגלת מקרבת. טקסט: גרור כדי למקם.','Drag inside a view to move it, wheel = zoom toward the pointer, up to ×300 (the three drawings share one scale). Isometric: drag turns, Shift + drag moves, wheel zooms. Text: drag to place.'],prTitleL:['כותרת','Title'],prNoteL:['למה הקונפיגורציה הזו עדיפה','Why this configuration is better'],prLegendC:['הצג מקרא','Show legend'],prStepB:['STEP','STEP'],prSpinSeeC:['רכיבים מסתובבים חצי שקופים','Rotating parts see-through'],prStepTip:['קובץ STEP של הקונפיגורציה כפי שהיא: אותו מקור (סקיצה / תלת־ממד), אותם רכיבים מסומנים ואותה שלדה. כל רכיב הוא חלק נפרד בהרכבה. הגאומטריה בנויה ממשולשים (לא גוף פרמטרי).','STEP of the configuration as placed: same source (sketch / 3D), same ticked parts and frame. Each part is its own component in the assembly. Geometry is triangles (not a parametric solid).'],stepFrame:['שלדה','Frame'],tStepBusy:['בונה STEP…','Building STEP…'],tStepNone:['אין רכיבים מוצבים לייצוא','No placed parts to export'],tStepDone:['STEP נשמר · {a} רכיבים','STEP saved · {a} parts'],spinL:['רכיב מסתובב (מדחף, גלגל): חצי שקוף עם עיגול סיבוב מקווקו','Rotating part (propeller, wheel): see-through with a dashed swept circle'],prPresentC:['מצב מצגת (בלי כפתורי זום והסברים)','Presentation mode (no zoom buttons or hints)'],hxMm:['מ״מ','mm'],prLabelsC:['שמות ההיטלים','View names'],prZoomT:['קנה מידה','Scale'],prResetB:['איפוס מבטים','Reset views'],prAddTextB:['+ הוסף טקסט','+ Add text'],prNewText:['טקסט חדש','New text'],prSize:['גודל','Size'],prPngB:['הורד תמונה PNG','Download PNG'],prPdfB:['הורד PDF','Download PDF'],prSrcT:['מה מוצג','Show'],prSrcSk:['הסקיצה 2D','The 2D sketch'],prSrcW:['התלת־ממד','The 3D layout'],prFrameC:['הצג שלדה','Show frame'],prTextsT:['טקסטים על הדף','Text on the page'],skPulled:['הועתקו {a} רכיבים מהתלת־ממד','{a} parts copied from 3D'],skSent:['{a} רכיבים הועברו לתלת־ממד','{a} parts sent to 3D'],skEmpty:['אין רכיבים בסקיצה','No parts in the sketch'],whySketch:['מוקם בסקיצה 2D.','Placed in the 2D sketch.'],skIntro:['סקיצה חופשית בלי הלוגיקה: מה שתמקם כאן לא משנה את התלת־ממד עד שתלחץ "העבר לתלת־ממד". בתלת־ממד יש כפתור "העבר לסקיצה 2D" לכיוון ההפוך.','Free sketch without the logic: nothing here changes the 3D until you press "Send to 3D". The 3D page has "Send to 2D sketch" for the other way.'],gIntro:['גרור מנקודה צבעונית בצד ימין של כרטיס (סוג החיבור) אל כרטיס אחר, אל נקודת חיבור שלו, או אל נקודה על השלד. לחיצה על חוט: עריכה ומחיקה. לחיצה כפולה על כרטיס: פרטי הרכיב. גלגלת: זום, גרירה ברקע: הזזה.','Drag from a coloured dot on the right of a card (the connection type) to another card, one of its ports, or a point on the frame. Click a wire to edit or delete it. Double-click a card for the part details. Wheel zooms, dragging the background pans.'],gLayoutBtn:['סדר את הגרף','Tidy the graph'],gFitBtn:['התאם למסך','Fit to screen'],gExpAllBtn:['פרוס / קבץ עותקים','Expand / group copies'],gWide:['הרחב / הצר','Widen / narrow'],gExpand:['פרוס לכרטיס לכל עותק','One card per copy'],gCollapse:['קבץ לכרטיס אחד','Group into one card'],gCentre:['מרכז השלד','Frame centre'],gAddPort:['+ נקודת חיבור','+ Port'],gAddPt:['+ נקודה על המודל','+ Point on the model'],gDragHint:['גרור לרכיב אחר כדי לחבר','Drag to another part to connect'],gNeedPt:['בלי שורת שלד בטבלה צריך לגרור אל נקודה מסוימת על המודל','Without a frame row, drop on a specific point of the model'],gUpdated:['החיבור הקיים עודכן','Existing connection updated'],gFromPort:['מנקודה','From point'],gToPort:['אל נקודה','To point'],units:['איזו יחידה לאיזו','Which unit to which'],unitAuto:['אוטומטי','Auto'],unitHint:['כשמספר העותקים שווה, עותק 1 מתחבר ליעד 1, עותק 2 ליעד 2 וכן הלאה. אחרת לקרוב ביותר. אפשר לשנות כאן לכל עותק.','When the counts match, copy 1 connects to target 1, copy 2 to target 2 and so on; otherwise to the nearest. You can change it here for each copy.'],nearest:['הקרוב ביותר','nearest'],pattern:['תבנית לעותקים','Pattern for the copies'],patCirc:['סביב ציר','Around an axis'],patLin:['בשורה','In a row'],patAround:['סביב','Around'],patRef:['נקודת הייחוס','Reference point'],patModel:['מרכז המודל','Model centre'],patAxis:['ציר','Axis'],patR:['רדיוס (מ"מ)','Radius (mm)'],patA0:['זווית התחלה (°)','Start angle (°)'],patStep:['מרווח (מ"מ)','Spacing (mm)'],patRot:['סובב כל עותק עם התבנית','Turn each copy with the pattern'],patGo:['סדר בתבנית','Arrange in pattern'],patHint:['הגובה לאורך הציר נלקח מעותק 1. רכיבים שמחוברים לעותקים (למשל מדחף צמוד למנוע) זזים איתם.','The position along the axis comes from copy 1. Parts fixed to the copies (e.g. a prop touching a motor) move with them.'],tPat:['{a} עותקים סודרו בתבנית','{a} copies arranged'],delPart:['מחק רכיב','Delete part'],qDelPart:['למחוק את "{a}" מהרשימה? החיבורים אליו יימחקו גם.','Delete "{a}" from the list? Connections to it are deleted too.'],w_blocked:['רכיב חוסם את הקו הישר','a part blocks the straight line'],w_notLevel:['לא באותו גובה','not at the same height'],w_noWay:['נקודת המעבר לא נמצאה','waypoint not found'],mapWay:['דרך נקודה','Through point'],tWay:['בחר נקודת מעבר','Pick a waypoint'],tHeld:['חיבור מגביל את התנועה. Alt בזמן גרירה עוקף, או כבה "אכוף חיבורים".','A connection limits this move. Hold Alt while dragging to override, or turn off "Enforce connections".'],enforce:['אכוף חיבורים','Enforce connections'],tEnfOn:['גרירה מוגבלת לפי החיבורים','Dragging is limited by connections'],tEnfOff:['גרירה חופשית','Free dragging'],m_touch:['צמוד','touching'],m_above:['מעל (יושב עליו)','on top (sits on it)'],m_below:['מתחת (תלוי מתחתיו)','below (hangs under it)'],w_wrongSide:['בצד הלא נכון','on the wrong side'],w_noOverlap:['לא אחד מעל השני','not over each other'],port:['נקודת חיבור','Port'],centre:['מרכז הרכיב','Part centre'],mapPort:['נקודה','Point'],mapPickBtn:['סמן בתלת-ממד','Mark in 3D'],tPort:['נקודת חיבור נוספה ל: {a}','Port added to: {a}'],tPortPick:['לחץ על הרכיב במקום שבו נמצא המחבר','Click the part where the connector is'],tPortPart:['צריך ללחוץ על רכיב, לא על המעטפת','Click on a part, not the shell'],mapMaxHint:['מגבלה (מ"מ): אורך לכבל, מרווח לצמוד / מעל / מתחת','Limit (mm): length for a cable, gap for touching / above / below'],page3d:['תלת-ממד','3D'],pageMap:['מפת חיבורים','Connection map'],mapAll:['הכול','All'],mapBad:['חורגים','failing'],mapLinks:['חיבורים','links'],mapRoot:['מתחיל מ','Start from'],mapLone:['רכיבים בלי חיבור','Parts with no connection'],mapAlso:['מחובר גם ל','Also connected to '],mapDel:['מחק את החיבור','Delete this connection'],mapAdd:['הוסף חיבור','Add connection'],mapFrom:['מ','From'],mapTo:['אל','To'],mapMax:['מגבלה (מ"מ)','Limit (mm)'],mapPick:['בחר שני רכיבים שונים','Pick two different parts'],mapAdded:['החיבור נוסף','Connection added'],mapIntro:['כל מערכת מוצגת כעץ נפרד: מתחילים מהרכיב המרכזי ויורדים לפי סדר החיבור. ליד כל רכיב: האורך בפועל מול המותר. ירוק בתוך המותר, אדום חורג, אפור כשהרכיבים עוד לא הוצבו. ↺ = חיבור שסוגר מעגל.','Each system is its own tree, from the central part down in connection order. Beside each part: actual length vs. allowed. Green within the limit, red over it, grey when the parts are not placed yet. ↺ = a link that closes a loop.'],linksTog:['חיבורים','Connections'],linkNone:['אין חיבורים. תן לרכיב את הכלל "מחובר ל", או הוסף חיבור בעמוד מפת החיבורים.','No connections. Give a part the rule "Connected to", or add one on the connection map page.'],notPlaced:['היעד לא הוצב','target not placed'],linkMissing:[' · היעד לא הוצב או לא נמצא',' · target not placed or not found'],kind:['סוג','Type'],k_data:['נתונים','data'],k_power:['חשמל','power'],k_water:['מים','water'],k_other:['אחר','other'],helpTitle:['איך משתמשים','How to use'],openExample:['פרויקט לדוגמה','Example project'],feedback:['מצאת תקלה או שיש לך הצעה?','Found a problem or have a suggestion?'],feedbackLink:['כתוב ב-GitHub','Write on GitHub'],version:['גרסה','Version'],updated:['עודכן','updated'],points:['נקודות על המודל','Points on the model'],addPoint:['+ סמן נקודה','+ Mark a point'],pointsNote:['לחץ על "סמן נקודה" ואז על המקום במודל. אחר כך אפשר לכוון אליה כללים כמו "קרוב ל" ו"רחוק מ".','Press "Mark a point", then click the spot on the model. Rules such as "close to" and "away from" can then target it.'],point:['נקודה','Point'],tPick:['לחץ על המקום במודל. Esc לביטול.','Click the spot on the model. Esc cancels.'],optParts:['רכיבים','Parts'],optPoints:['נקודות','Points'],optCats:['קטגוריות','Categories'],cogLine:['X: {a} מ"מ, Z: {b} מ"מ.','X: {a} mm, Z: {b} mm.'],cogH:['גובה: {a} מ"מ.','Height: {a} mm.'],fillLine:['מלא {a}, ריק {b}.','Full {a}, empty {b}.'],fillShift:['בין מלא לריק מרכז הכובד זז {a} מ"מ אופקית ו-{b} מ"מ בגובה.','Between full and empty the centre of gravity moves {a} mm sideways and {b} mm in height.'],sheetCog:['מרכז כובד','Centre of gravity'],sheetChecks:['בדיקות','Checks'],date:['תאריך','Date']
};
var lang='he',VERSION='1.55',UPDATED='2026-11-21';
function t(k,a,b){var s=(L[k]||[k,k])[lang==='he'?0:1];if(a!==undefined)s=s.replace('{a}',a);if(b!==undefined)s=s.replace('{b}',b);return s;}
function applyLang(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==='he'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(function(e){e.textContent=t(e.dataset.t);});
  setSeg('segLang',lang);
  $('#verTxt').textContent=t('version')+' '+VERSION+' · '+t('updated')+' '+UPDATED;$('#verBrand').textContent='v'+VERSION;
}

/* ================= rule bank ================= */
/* base behaviours: how a rule is checked and how auto-arrange scores it */
var BASES={link:1,low:1,high:1,near:1,far:1,center:1,wall:1,clear:1,top:1,sym:1,trim:1,ref:1,manual:1};
var BANK=[
 {id:'link',base:'link',tg:1,ds:300,n:['מחובר ל','Connected to'],d:['חיבור בין שני רכיבים, למשל מחשב ל-GPS. סוג: data, power, water, mech. אופן: כבל או צינור (נבדק אורך הקו הישר), צמוד (נבדק המרווח), מעל או מתחת (נבדק שהרכיב יושב על השני). אפשר למדוד מנקודות חיבור שסימנת על הרכיבים.','A connection between two parts, e.g. computer to GPS. Type: data, power, water, mech. How: cable or hose (straight-line length is checked), touching (gap is checked), above or below (one part sits on the other). Can be measured from ports marked on the parts.']},
 {id:'low',base:'low',n:['נמוך ככל האפשר','As low as possible'],d:['לרכיבים כבדים: מוריד את מרכז הכובד. נבדק: מרכז הרכיב בשליש התחתון של הגובה.','For heavy parts: lowers the centre of gravity. Checked: part centre in the lower third of the height.']},
 {id:'high',base:'high',n:['גבוה ככל האפשר','As high as possible'],d:['לאנטנות, GPS ומצלמות שצריכות שדה ראייה. נבדק: מרכז הרכיב בשליש העליון.','For antennas, GPS and cameras that need a clear view. Checked: part centre in the upper third.']},
 {id:'near',base:'near',tg:1,ds:50,n:['קרוב לרכיב אחר','Close to another part'],d:['לקיצור חיווט או צנרת, למשל בקר ליד המנוע שלו. נבדק: המרווח קטן מהמרחק שהוגדר.','Keeps wiring or piping short, e.g. a controller beside its motor. Checked: gap below the set distance.']},
 {id:'far',base:'far',tg:1,ds:30,n:['רחוק מרכיב אחר','Away from another part'],d:['מפני חום, רעש חשמלי או רטיבות, למשל סוללה מול לוח בקרה. נבדק: המרווח גדול מהמרחק שהוגדר.','Against heat, electrical noise or moisture, e.g. battery vs. control board. Checked: gap above the set distance.']},
 {id:'center',base:'center',ds:20,n:['מעל נקודת הייחוס','Over the reference point'],d:['לרכיב כבד או רכיב שהמסה שלו משתנה (מיכל), כדי שהאיזון לא ישתנה. נבדק: מרחק אופקי מנקודת הייחוס.','For a heavy part or one whose mass changes (a tank), so balance stays put. Checked: horizontal distance from the reference.']},
 {id:'wall',base:'wall',ds:10,n:['צמוד לדופן חיצונית','Against an outer wall'],d:['לחיישנים, מצלמות, מחברי טעינה ופתחי אוורור. נבדק: מרחק מגבול המעטפת.','For sensors, cameras, charge connectors and vents. Checked: distance from the shell boundary.']},
 {id:'clear',base:'clear',ds:15,n:['מרווח אוורור סביב','Clearance around'],d:['לרכיבים שמתחממים: בקרי מנוע, מעבדים, ממירים. נבדק: אין רכיב אחר בתוך המרווח.','For parts that heat up: motor controllers, processors, converters. Checked: no other part inside the gap.']},
 {id:'top',base:'top',n:['נגיש מלמעלה','Reachable from above'],d:['לרכיבים שמחליפים או ממלאים: סוללה, מיכל. נבדק: אין רכיב אחר מעליו.','For parts that get swapped or refilled: battery, tank. Checked: nothing sits above it.']},
 {id:'sym',base:'sym',n:['סימטרי סביב נקודת הייחוס','Symmetric about the reference'],d:['לרכיבים שמופיעים בזוגות או יותר: מנועים, גלגלים. נבדק: סכום ההיסטים של כל היחידות מתאפס.','For parts that come in pairs or more: motors, wheels. Checked: the offsets of all units cancel out.']},
 {id:'trim',base:'trim',n:['משקל איזון','Trim weight'],d:['רכיב שאין לו דרישת מיקום ולכן מוזז לאן שמאזן את מרכז הכובד. מוצב אחרון בסידור האוטומטי.','A part with no position demand, moved wherever it balances the centre of gravity. Placed last by auto-arrange.']},
 {id:'ref',base:'ref',n:['מגדיר נקודת ייחוס','Defines the reference point'],d:['נקודת האיזון של הפרויקט נלקחת מהמיקום של הרכיב הזה (ממוצע אם יש כמה יחידות). הסידור האוטומטי לא מזיז אותו.','The project balance point is taken from this part (the average if there are several units). Auto-arrange does not move it.']},
 {id:'dry',base:'far',tg:1,ds:40,n:['רחוק ממים','Away from water'],d:['לאלקטרוניקה במוצר שיש בו מיכל, משאבה או צנרת. בחר את רכיב המים כיעד.','For electronics in a product with a tank, pump or piping. Pick the water part as the target.']},
 {id:'emi',base:'far',tg:1,ds:50,n:['רחוק מרעש חשמלי','Away from electrical noise'],d:['למצפן, GPS ומקלטים, שמושפעים ממנועים, בקרים וכבלי הספק. בחר את מקור הרעש כיעד.','For compass, GPS and receivers, which are disturbed by motors, controllers and power leads. Pick the noise source as the target.']},
 {id:'los',base:'manual',n:['שדה ראייה פנוי','Clear field of view'],d:['למצלמות, לידאר ורדאר: שום דבר לא חוסם את כיוון המבט. לא נבדק אוטומטית.','For cameras, lidar and radar: nothing blocks the viewing direction. Not checked automatically.']},
 {id:'svc',base:'manual',n:['גישה לתחזוקה','Service access'],d:['אפשר להגיע לרכיב ולהחליף אותו בלי לפרק רכיבים אחרים. לא נבדק אוטומטית.','The part can be reached and replaced without removing others. Not checked automatically.']},
 {id:'spin',base:'spin',n:['רכיב מסתובב','Rotating part'],d:['למדחפים, גלגלים ומאווררים: הרכיב מוצג חצי שקוף עם עיגול מקווקו של שטח הסיבוב. ציר הסיבוב = ציר הגליל אם הצורה גליל, אחרת המידה הדקה ביותר. לא נבדק.','For propellers, wheels and fans: shown see-through with a dashed circle of the swept area. Spin axis = the cylinder axis if the shape is a cylinder, otherwise the thinnest dimension. Not checked.']},
 {id:'vib',base:'manual',n:['בידוד מרעידות','Vibration isolation'],d:['לחיישני תנועה ומצלמות: לא מחוברים ישירות למקור רעידות. לא נבדק אוטומטית.','For motion sensors and cameras: not mounted straight onto a vibration source. Not checked automatically.']}
];
function bank(){return BANK.concat((P&&P.customRules)||[]);}
function ruleDef(id){return bank().filter(function(r){return r.id===id;})[0];}
function ruleName(r){var d=ruleDef(r.r);if(!d)return r.r;var s=d.n[lang==='he'?0:1]||d.n[0];if(d.tg&&r.t){var pq=P&&(P.points||[]).filter(function(q){return q.id===r.t;})[0];s+=' · '+(pq?pq.name:r.t);}if(d.ds!==undefined&&d.base!=='manual')s+=' · '+(d.base==='link'?'≤ '+linkMax(r):num(r.d,d.ds))+' '+t('dist');if(r.m&&r.m!=='cable')s+=' · '+t('m_'+r.m);if(r.k)s+=' · '+t('k_'+r.k);return s;}
function parseRules(txt){var out=[];String(txt||'').split(/[;\n]/).forEach(function(s){s=s.trim();if(!s)return;var a=s.split(':').map(function(x){return x.trim();}),d=ruleDef(a[0]);if(!d)return;var nm={};if(d.base==='link')a=a.filter(function(x,ix){var mm=ix&&/^(v|a)\s*=(.*)$/i.exec(x);if(mm){nm[mm[1].toLowerCase()]=mm[2].trim();return false;}return true;});
  var r={r:d.id};if(d.tg){r.t=a[1]||'';if(a[2]!==undefined&&a[2]!=='')r.d=num(a[2],d.ds);if(d.base==='link'){if(a[3])r.k=LKIND(a[3]);if(a[4])r.m=LMODE(a[4]);if(a[5])r.pa=a[5];if(a[6])r.pb=a[6];if(a[7])r.w=a[7];if(a[8]){var um=a[8].replace(/^u\s*=\s*/i,'').split(',').map(function(x){return Math.max(0,Math.round(num(x,0)));});if(um.some(function(x){return x>0;}))r.u=um;}if(nm.v)r.v=nm.v;if(num(nm.a,0)>0)r.a=num(nm.a,0);}}else if(a[1]!==undefined&&d.ds!==undefined)r.d=num(a[1],d.ds);out.push(r);});return out;}
function rulesText(rs){return (rs||[]).map(function(r){var d=ruleDef(r.r),s=r.r;if(d&&d.base==='link'){var f=[r.t||'',r.d!==undefined?r.d:'',r.k||'',r.m&&r.m!=='cable'?r.m:'',r.pa?portName(r.pa):'',r.pb?portName(r.pb):'',r.w?portName(r.w):'',r.u&&r.u.some(function(x){return x>0;})?'u='+r.u.join(','):''];while(f.length>1&&f[f.length-1]==='')f.pop();return s+':'+f.join(':')+(r.v?':v='+r.v:'')+(r.a?':a='+r.a:'');}if(d&&d.tg)s+=':'+(r.t||'')+(r.d!==undefined||r.k?':'+(r.d!==undefined?r.d:d.ds):'')+(r.k?':'+r.k:'');else if(r.d!==undefined)s+=':'+r.d;return s;}).join('; ');}

var KINDS=['data','power','water','mech','other'],KCOL={data:'#2f6fd0',power:'#d08a12',water:'#1a9aa8',mech:'#6b6f66',other:'#7a5d74'};
var MODES=['cable','rigid','via','at','above','below','beside','inside','touch','axis'],FOLLOW={touch:1,above:1,below:1,axis:1,inside:1,at:1,beside:1};
/* two kinds of connection: mechanical = where the part sits (it jumps there and stays), everything else = a cable (only drawn and length-checked) */
var MOUNTS=['at','above','below','beside','inside'],MOUNT={at:1,above:1,below:1,beside:1,inside:1,touch:1,axis:1},CABLES=['cable','rigid','via'];
function modeOpts(kind,cur){var L=kind==='mech'?MOUNTS.slice():CABLES.slice();if(cur&&L.indexOf(cur)<0)L.push(cur);return L;}
function ptTarget(rl){if(!P)return false;var k=nk(rl.t),fp=framePart();if(fp&&(k===nk(fp.id)||k===nk(fp.name)))return true;return activePoints().some(function(q){return nk(q.id)===k||nk(q.name)===k;});}
function normLink(rl){var m=rl.m||'cable';
  if(MOUNT[m]){rl.k='mech';if(m==='touch'||m==='axis')rl.m=(rl.pb||rl.pa||ptTarget(rl))?'at':'beside';}
  else if((rl.k||'data')==='mech'){rl.m=(rl.pb||ptTarget(rl))?'at':'above';delete rl.d;delete rl.w;}
  return rl;}
function setKind(rl,v){var was=rl.k||'data';rl.k=v;if(v==='mech'&&was!=='mech'){rl.m=(rl.pb||ptTarget(rl))?'at':'above';delete rl.d;delete rl.w;}else if(v!=='mech'&&MOUNT[rl.m||'cable']){delete rl.m;delete rl.d;}}
function normAll(){var sh={};(P.shells||[]).forEach(function(S){sh[S.id]=1;});autoFrameRole();
  P.parts.forEach(function(p){p.rules=(p.rules||[]).filter(function(rl){var d=ruleDef(rl.r);if(!d||d.base!=='link')return true;var q=(P.points||[]).filter(function(x){return x.id===rl.t;})[0];return !(q&&q.shellId&&!sh[q.shellId]);});
    p.rules.forEach(function(rl){var d=ruleDef(rl.r);if(!d||d.base!=='link')return;normLink(rl);if(rl.u&&rl.u.every(function(v){return v<=1;})){var k=nk(rl.pb||rl.t),one=activePoints().filter(function(q){return nk(q.id)===k||nk(q.name)===k;});if(one.length===1&&ptFamily(one,rl).length>1)delete rl.u;}});});}
/* a model that was never given a role, with a "frame" row in the table, is a frame (an open structure), not a closed box */
function autoFrameRole(){var S=(P.shells||[]).filter(function(s){return s.id===P.work.shellId;})[0];if(!S||S.role)return;var g=guessFramePart();if(g){S.role='frame';S.part=g;if(shell.n){rebuildInst();buildRuntime();rebuildShell();syncAll();}}}
function LMODE(x){x=String(x||'').toLowerCase().trim();var al={inside:'inside',in:'inside',within:'inside','בתוך':'inside',cable:'cable',flex:'cable',hose:'cable','כבל':'cable','גמיש':'cable',rigid:'rigid','קשיח':'rigid',via:'via',through:'via','דרך':'via',beside:'beside',side:'beside','לצד':'beside',axis:'axis',coaxial:'axis','ציר':'axis',touch:'touch',contact:'touch',flush:'touch','צמוד':'touch',above:'above',on:'above','מעל':'above',below:'below',under:'below','מתחת':'below'};return al[x]||'cable';}
/* default limit per mode: cable = length, touch = allowed gap, above/below = allowed vertical gap */
function linkMax(rl){if(rl.d!==undefined&&rl.d!==''&&rl.d!==null)return num(rl.d,300);var m=rl.m||'cable';if(m==='inside')return 0;if(m==='at')return 1;return m==='cable'||m==='rigid'?300:m==='via'?400:m==='touch'||m==='axis'?2:5;}
/* ports: points marked on a part; stored in the part's own frame so they move and turn with it */
function portsOf(pid){return (P.points||[]).filter(function(q){return q.part===pid;});}
function portByKey(key,pid){var k=nk(key);if(!k)return null;return (P.points||[]).filter(function(q){return q.part&&(!pid||q.part===pid)&&(nk(q.id)===k||nk(q.name)===k);})[0]||null;}
function portName(key){var q=(P.points||[]).filter(function(x){return x.id===key;})[0];return q?q.name:key;}
function portWorld(q,iid){var it=P.work.items[iid];_v.set(q.lp[0],q.lp[1],q.lp[2]).applyQuaternion(_q.set(it.q[0],it.q[1],it.q[2],it.q[3]));return [it.p[0]+_v.x,it.p[1]+_v.y,it.p[2]+_v.z];}
function LKIND(x){x=String(x||'').toLowerCase().trim();var al={mech:'mech',mount:'mech','מכני':'mech',signal:'data',data:'data','נתונים':'data','תקשורת':'data',power:'power','חשמל':'power','מתח':'power',water:'water','מים':'water',hose:'water',fluid:'water'};return al[x]||(KINDS.indexOf(x)>=0?x:'other');}
/* ================= project model ================= */
var CAT_COL=['#3d4a63','#8a6f4d','#5d7a66','#9a9f93','#7a5d74','#b08a3c','#4f7f8a','#2b2c29'];
var projects=[],P=null,geo={};   /* geo[id]=Float32Array of triangle positions (raw file units) */
function freshProject(name){return {id:uid('p'),name:name||t('project'),example:false,updatedAt:Date.now(),ref:{label:'',x:0,z:0},tol:10,parts:[],shells:[],customRules:[],points:[],configs:[],
  work:{name:t('cfg')+' 1',shellId:null,items:{}}};}
function exampleProject(){
  var p=freshProject(t('exName'));p.example=true;p.ref.label=lang==='he'?'מרכז הבסיס':'Base centre';
  var src=lang==='he'?'דוגמה, לא נתון אמיתי':'example, not real data';
  p.parts=[
   {id:'base',name:lang==='he'?'יחידת הנעה':'Drive unit',model:'',cat:lang==='he'?'הנעה':'Drive',qty:2,size:[120,120,40],mass:1.5,shape:'cylz',rules:[{r:'ref'},{r:'sym'}],notes:'',src:src},
   {id:'battery',name:lang==='he'?'סוללה':'Battery',model:'',cat:lang==='he'?'חשמל':'Power',qty:1,size:[200,50,120],mass:2,shape:'box',rules:[{r:'low'},{r:'top'}],notes:'',src:src},
   {id:'tank',name:lang==='he'?'מיכל':'Tank',model:'',cat:lang==='he'?'נוזלים':'Fluid',qty:1,size:[160,200,160],mass:4.5,massE:0.5,shape:'cyly',rules:[{r:'center',d:20}],notes:'',src:src},
   {id:'ctrl',name:lang==='he'?'לוח בקרה':'Control board',model:'',cat:lang==='he'?'בקרה':'Control',qty:1,size:[100,25,80],mass:0.2,shape:'box',rules:[{r:'dry',t:'tank',d:40},{r:'clear',d:15},{r:'link',t:'cam',d:400,k:'data'},{r:'link',t:'aux',d:250,k:'power'}],notes:'',src:src},
   {id:'cam',name:lang==='he'?'מצלמה':'Camera',model:'',cat:lang==='he'?'חישה':'Sensing',qty:1,size:[60,40,30],mass:0.1,shape:'box',rules:[{r:'high'},{r:'wall',d:10},{r:'los'}],notes:'',src:src},
   {id:'aux',name:lang==='he'?'ממיר מתח':'Converter',model:'',cat:lang==='he'?'חשמל':'Power',qty:1,size:[80,30,60],mass:0.4,shape:'box',rules:[{r:'trim'},{r:'link',t:'battery',d:250,k:'power'}],notes:'',src:src}
  ];
  var sid='exshell';geo[sid]=boxShellGeo(420,520,260,6);
  p.shells=[{id:sid,name:lang==='he'?'מעטפת לדוגמה':'Example shell',unit:'1',up:'y',turn:'0',under:0,kind:'hollow',gen:[420,520,260,6]}];
  p.work.shellId=sid;
  p.work.items={'base#1':{on:true,p:[0,70,90],q:[0,0,0,1],lock:true,ext:false,why:null},'base#2':{on:true,p:[0,70,-90],q:[0,0,0,1],lock:true,ext:false,why:null}};
  return p;
}
/* hollow open-top box, wall thickness w: outer + inner surfaces as triangles */
function boxShellGeo(X,Y,Z,w){
  var a=[];
  function quad(p,q,r,s){a.push(p[0],p[1],p[2],q[0],q[1],q[2],r[0],r[1],r[2],p[0],p[1],p[2],r[0],r[1],r[2],s[0],s[1],s[2]);}
  function shellBox(x,y0,y1,z,bottom){var x0=-x/2,x1=x/2,z0=-z/2,z1=z/2;
    quad([x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]);quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);
    quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);quad([x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]);
    if(bottom)quad([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);}
  shellBox(X,0,Y,Z,true);shellBox(X-2*w,w,Y,Z-2*w,true);
  /* rim */
  var xo=X/2,zo=Z/2,xi=xo-w,zi=zo-w;
  quad([-xo,Y,-zo],[xo,Y,-zo],[xi,Y,-zi],[-xi,Y,-zi]);quad([-xo,Y,zo],[xo,Y,zo],[xi,Y,zi],[-xi,Y,zi]);
  quad([-xo,Y,-zo],[-xo,Y,zo],[-xi,Y,zi],[-xi,Y,-zi]);quad([xo,Y,-zo],[xo,Y,zo],[xi,Y,zi],[xi,Y,-zi]);
  return new Float32Array(a);
}
var INST=[],INST_BY={};
function framePartId(){var S=P&&(P.shells||[]).filter(function(s){return s.id===P.work.shellId;})[0];return S&&S.role==='frame'&&S.part&&P.parts.some(function(p){return p.id===S.part;})?S.part:null;}
function framePart(){var id=framePartId();return id?P.parts.filter(function(p){return p.id===id;})[0]:null;}
function guessFramePart(){var c=P.parts.filter(function(p){return /frame|chassis|שלד/i.test(p.id+' '+p.name);});return c.length===1?c[0].id:'';}
function rebuildInst(){
  INST=[];INST_BY={};var fid=framePartId();
  P.parts.forEach(function(p,ci){if(p.id===fid)return;var n=Math.max(1,Math.round(num(p.qty,1)));
    for(var i=1;i<=n;i++){var iid=n>1?p.id+'#'+i:p.id;var o={iid:iid,part:p,label:n>1?p.name+' '+i:p.name};INST.push(o);INST_BY[iid]=o;}});
  var it=P.work.items,keep={};
  INST.forEach(function(i){keep[i.iid]=it[i.iid]&&Array.isArray(it[i.iid].p)?it[i.iid]:{on:false,p:[0,0,0],q:[0,0,0,1],lock:false,ext:false,why:null};});
  P.work.items=keep;
}
function cats(){var c=[];P.parts.forEach(function(p){var k=p.cat||'—';if(c.indexOf(k)<0)c.push(k);});return c;}
function catColor(c){var hu=catHue(c);return hslHex(hu,hu>=40&&hu<=70?0.7:0.5,hu>=40&&hu<=70?0.46:0.42);}
function psize(p){return [Math.max(0.5,num(p.size[0],10)),Math.max(0.5,num(p.size[1],10)),Math.max(0.5,num(p.size[2],10))];}
function isSpin(p){return (p.rules||[]).some(function(r){return r.r==='spin';});}
var SPIN_SIG='';function spinSig(){return P?P.parts.filter(isSpin).map(function(p){return p.id;}).join(','):'';}
/* a rotating part: its swept cylinder is exactly the table's cylinder (shape cylx/cyly/cylz: diameter = the larger of the two cross dimensions, height = the axis dimension, centred, same as the drawn block);
   a part that is not a cylinder sweeps around its thinnest table dimension, radius = half the larger of the other two */
function spinSpec(p){if(!isSpin(p))return null;var s=psize(p),a=cylAxis(p),r;
  if(a>=0)r=Math.max(s[(a+1)%3],s[(a+2)%3])/2;else{a=s.indexOf(Math.min(s[0],s[1],s[2]));var o=[0,1,2].filter(function(i){return i!==a;});r=Math.max(s[o[0]],s[o[1]])/2;}
  return {a:a,r:r,c:[0,0,0],h:s[a]};}
function cylAxis(p){return p.shape==='cylx'?0:p.shape==='cyly'?1:p.shape==='cylz'?2:-1;}
function pmass(p){return fill==='empty'&&p.massE!==undefined&&p.massE!==''&&p.massE!==null?num(p.massE,0):num(p.mass,0);}
var fill='full';

/* ================= three.js scene ================= */
var vp=$('#viewport'),canvas=$('#gl');
var renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,preserveDrawingBuffer:true});
renderer.localClippingEnabled=true;renderer.outputEncoding=THREE.sRGBEncoding;
var scene=new THREE.Scene();
scene.add(new THREE.HemisphereLight(0xffffff,0x8e98a3,0.9));
var sun=new THREE.DirectionalLight(0xffffff,0.75);sun.position.set(400,1800,700);scene.add(sun);
/* the 3D view is isometric: a parallel (orthographic) camera, opened looking along (1,1,1) */
var persp=new THREE.OrthographicCamera(-600,600,600,-600,1,200000),ortho=new THREE.OrthographicCamera(-600,600,600,-600,1,40000),camera=persp;
var controls=new THREE.OrbitControls(persp,canvas);controls.enableDamping=false;controls.addEventListener('change',requestRender);
var theme={viewport:'#e9ece4',grid:'#b7bcb1',ink:'#1b1c1a',accent:'#1c3f8f',warn:'#a86a05',crit:'#c5432c'},gridH=null;
function readTheme(){
  var cs=getComputedStyle(document.documentElement);
  Object.keys(theme).forEach(function(k){var v=cs.getPropertyValue('--'+k).trim();if(v)theme[k]=v;});
  renderer.setClearColor(new THREE.Color(theme.viewport),1);
  if(gridH)scene.remove(gridH);
  gridH=new THREE.GridHelper(3000,30,new THREE.Color(theme.grid),new THREE.Color(theme.grid));gridH.material.transparent=true;gridH.material.opacity=0.5;gridH.position.y=0.3;gridH.visible=ui.floor;scene.add(gridH);
  edgeMat.color.set(theme.ink);requestRender();
}
var shellGroup=new THREE.Group();scene.add(shellGroup);
var cutPlane=new THREE.Plane(new THREE.Vector3(0,0,-1),0);
var shellMat=new THREE.MeshStandardMaterial({color:'#c9cdc4',roughness:0.6,metalness:0.02,side:THREE.DoubleSide});
var edgeMat=new THREE.LineBasicMaterial({color:0x1b1c1a});
var ui={view:'iso',shell:'glass',mode:'detail',labels:false,grid:true,magnet:true,links:true,enforce:true,onlyLinked:true,pts:true,ltags:true,marks:true,floor:true,rotStep:90};
/* per-viewer view preferences (fold state, hidden items) */
var PREF=(function(){try{return JSON.parse(localStorage.getItem('cs.pref')||'{}')||{};}catch(e){return {};}})();function savePref(){try{localStorage.setItem('cs.pref',JSON.stringify(PREF));}catch(e){}}
['pts','ltags','marks','floor','labels','links'].forEach(function(k){if(typeof PREF[k]==='boolean')ui[k]=PREF[k];});
var shell={n:0,T:null,box:new THREE.Box3(),idx:null,kind:'hollow',ver:0};
var partsGroup=new THREE.Group();scene.add(partsGroup);
var RT={},selected=null,pointsGroup=new THREE.Group(),pickMode=false;scene.add(pointsGroup);
function renderPoints(){
  while(pointsGroup.children.length)pointsGroup.remove(pointsGroup.children[0]);document.querySelectorAll('.ptag').forEach(function(e){e.remove();});
  var ul=$('#points');ul.textContent='';if(!P.points)P.points=[];
  activePoints().forEach(function(q){var m=new THREE.Mesh(new THREE.SphereGeometry(7,16,12),new THREE.MeshBasicMaterial({color:theme.accent,depthTest:false}));m.position.set(q.p[0],q.p[1],q.p[2]);m.renderOrder=45;pointsGroup.add(m);
    var tg=el('div','ptag',q.name);tg.dataset.pid=q.id;$('#tags').appendChild(tg);
    var li=el('li','row');li.style.flexWrap='nowrap';var inp=el('input');inp.type='text';inp.id='pt_'+q.id;inp.maxLength=30;inp.value=q.name;inp.onchange=function(){var old=q.name,nv=inp.value.trim()||old;q.name=nv;
      P.parts.forEach(function(p){(p.rules||[]).forEach(function(r){if(r.t===old)r.t=q.id;});});renderPoints();runChecks();refreshUI();touch();};li.appendChild(inp);
    li.appendChild(el('span','mono',q.p.map(function(n){return Math.round(n);}).join(', ')));
    li.appendChild(btn('small danger','✕',function(){P.points=P.points.filter(function(x){return x!==q;});renderPoints();runChecks();refreshUI();touch();}));ul.appendChild(li);});
  (P.points||[]).filter(function(q){return q.part;}).forEach(function(q){var pp=P.parts.filter(function(x){return x.id===q.part;})[0];if(!pp)return;
    var li=el('li','row');li.style.flexWrap='nowrap';var inp=el('input');inp.type='text';inp.id='pt_'+q.id;inp.maxLength=30;inp.value=q.name;inp.onchange=function(){q.name=inp.value.trim()||q.name;renderPoints();runChecks();refreshUI();touch();};li.appendChild(inp);
    li.appendChild(el('span','mono',pp.name.slice(0,18)));
    li.appendChild(btn('small danger','✕',function(){P.points=P.points.filter(function(x){return x!==q;});P.parts.forEach(function(p){(p.rules||[]).forEach(function(r){if(r.pa===q.id)delete r.pa;if(r.pb===q.id)delete r.pb;});});renderPoints();runChecks();refreshUI();touch();}));ul.appendChild(li);});
  requestRender();
}
function applyVis(){if(gridH)gridH.visible=ui.floor;pointsGroup.visible=ui.pts;refGroup.visible=ui.marks;if(!ui.marks)cogGroup.visible=false;else if(checks&&checks.cog)cogGroup.visible=true;
  var ann=ui.pts||ui.labels||ui.links||ui.ltags||ui.marks||ui.floor;$('#viewport').classList.toggle('noann',!ann);var b=$('#btnHideAll');if(b)b.textContent=ann?t('hideAll'):t('showAll');
  ['pts','labels','links','ltags','marks','floor'].forEach(function(k){PREF[k]=ui[k];});savePref();requestRender();}
function setPick(on){pickMode=on;vp.classList.toggle('picking',on);$('#btnPoint').setAttribute('aria-pressed',String(on));if(on)toast(t('tPick'));}
function pickPoint(e){setRay(e);var objs=[];shellGroup.children.forEach(function(c){if(c.isMesh)objs.push(c);});INST.forEach(function(i){if(P.work.items[i.iid].on){var r=RT[i.iid];objs.push(r.detail.visible?r.detail:r.block);}});
  var hits=ray.intersectObjects(objs,true).filter(function(x){return x.object.isMesh;}),pt=hits.length?hits[0].point:ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),0),new THREE.Vector3());
  if(!pt)return;var n=1;
  var hp=hits.length?(function(){var o=hits[0].object;while(o&&o.parent!==partsGroup)o=o.parent;for(var id in RT)if(o&&RT[id].root===o)return id;return null;})():null;
  if(hp){var inst=INST_BY[hp],it=P.work.items[hp];_v.set(pt.x-it.p[0],pt.y-it.p[1],pt.z-it.p[2]).applyQuaternion(_q.set(it.q[0],it.q[1],it.q[2],it.q[3]).invert());
    while(P.points.some(function(q){return q.part===inst.part.id&&q.name===t('port')+' '+n;}))n++;
    var np={id:uid('pt'),name:t('port')+' '+n,part:inst.part.id,lp:[Math.round(_v.x*10)/10,Math.round(_v.y*10)/10,Math.round(_v.z*10)/10]};P.points.push(np);setPick(false);renderPoints();runChecks();refreshUI();touch();toast(t('tPort',inst.part.name));
    if(gPickFor){gPickFor=null;showPage('graph');return;}
    if(mapPickFor){var side=mapPickFor;mapPickFor=null;showPage('map');$(side==='a'?'#mfFrom':'#mfTo').value=inst.part.id;renderMapForm();$(side==='a'?'#mfPa':'#mfPb').value=np.id;}return;}
  if(mapPickFor){mapPickFor=null;toast(t('tPortPart'));return;}
  while(P.points.some(function(q){return q.name===t('point')+' '+n;}))n++;
  P.points.push({id:uid('pt'),name:t('point')+' '+n,p:[Math.round(pt.x*10)/10,Math.round(pt.y*10)/10,Math.round(pt.z*10)/10],shellId:shell.n?P.work.shellId:null});setPick(false);renderPoints();touch();if(gPickFor){gPickFor=null;showPage('graph');}}
var cogGroup=new THREE.Group(),refGroup=new THREE.Group();
(function(){
  var c=document.createElement('canvas');c.width=128;c.height=64;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,64);x.fillStyle='#111';x.fillRect(0,0,32,32);x.fillRect(64,0,32,32);x.fillRect(32,32,32,32);x.fillRect(96,32,32,32);
  var s=new THREE.Mesh(new THREE.SphereGeometry(11,24,16),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),depthTest:false}));s.renderOrder=40;cogGroup.add(s);
  var line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0),new THREE.Vector3(0,-1,0)]),new THREE.LineDashedMaterial({color:0x1b1c1a,dashSize:14,gapSize:8,depthTest:false,transparent:true}));line.name='drop';line.renderOrder=39;cogGroup.add(line);
  var ring=new THREE.Mesh(new THREE.RingGeometry(14,18,32),new THREE.MeshBasicMaterial({color:0x1b1c1a,depthTest:false,side:THREE.DoubleSide}));ring.rotation.x=-PI/2;ring.name='ring';ring.renderOrder=39;cogGroup.add(ring);
  cogGroup.visible=false;scene.add(cogGroup);
  /* reference marker: cross on the floor + vertical line */
  var m=new THREE.LineBasicMaterial({color:0x1c3f8f,depthTest:false,transparent:true});
  var g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-40,0,0),new THREE.Vector3(40,0,0),new THREE.Vector3(0,0,-40),new THREE.Vector3(0,0,40),new THREE.Vector3(0,0,0),new THREE.Vector3(0,1,0)]);
  var ls=new THREE.LineSegments(g,m);ls.renderOrder=38;ls.name='cross';refGroup.add(ls);scene.add(refGroup);
})();

function transformGeo(raw,S,center3){
  var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(raw),3));
  var k=Number(S.unit)||1;g.scale(k,k,k);if(S.up==='z')g.rotateX(-PI/2);var tn=Number(S.turn)||0;if(tn)g.rotateY(tn*PI/2);
  g.computeBoundingBox();var b=g.boundingBox;
  if(center3)g.translate(-(b.min.x+b.max.x)/2,-(b.min.y+b.max.y)/2,-(b.min.z+b.max.z)/2);
  else g.translate(-(b.min.x+b.max.x)/2,-b.min.y+num(S.under,0),-(b.min.z+b.max.z)/2);
  g.computeVertexNormals();g.computeBoundingBox();return g;
}
function curShell(){return P.shells.filter(function(s){return s.id===P.work.shellId&&geo[s.id];})[0]||null;}
function rebuildShell(){
  while(shellGroup.children.length){var c=shellGroup.children.pop();if(c.geometry)c.geometry.dispose();}
  var S=curShell();shell.ver++;
  if(!S){shell.n=0;shell.T=null;shell.idx=null;shell.box.makeEmpty();shell.role='shell';shell.mass=0;return;}
  var g=transformGeo(geo[S.id],S,false),Pp=g.attributes.position.array,n=Pp.length/9;
  shell.T=Pp;shell.n=n;shell.box.copy(g.boundingBox);shell.kind=S.kind||'hollow';shell.role=S.role||'shell';shell.mass=Math.max(0,num(S.mass,0));var fp=framePart();if(!shell.mass&&fp)shell.mass=pmass(fp)*Math.max(1,Math.round(num(fp.qty,1)));
  /* centre of the model's surface (area weighted): where the frame/shell mass is taken to sit */
  var ca=0,cc=[0,0,0];for(var ti=0;ti<n;ti++){var to=ti*9,ux=Pp[to+3]-Pp[to],uy=Pp[to+4]-Pp[to+1],uz=Pp[to+5]-Pp[to+2],vx=Pp[to+6]-Pp[to],vy=Pp[to+7]-Pp[to+1],vz=Pp[to+8]-Pp[to+2],ar=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)/2;ca+=ar;for(var k3=0;k3<3;k3++)cc[k3]+=ar*(Pp[to+k3]+Pp[to+3+k3]+Pp[to+6+k3])/3;}
  shell.cen=ca>0?[cc[0]/ca,cc[1]/ca,cc[2]/ca]:[0,0,0];
  /* spatial index: for each axis a 2D bucket grid of triangle ids on the plane perpendicular to it */
  var bb=shell.box,sz=bb.getSize(new THREE.Vector3()),cell=Math.max(8,Math.max(sz.x,sz.y,sz.z)/60);
  shell.cell=cell;shell.idx=[{},{},{}];
  var mn=[bb.min.x,bb.min.y,bb.min.z];shell.mn=mn;
  for(var i=0;i<n;i++){var o=i*9;
    for(var ax=0;ax<3;ax++){var u=(ax+1)%3,v=(ax+2)%3;
      var u0=Math.min(Pp[o+u],Pp[o+3+u],Pp[o+6+u]),u1=Math.max(Pp[o+u],Pp[o+3+u],Pp[o+6+u]),v0=Math.min(Pp[o+v],Pp[o+3+v],Pp[o+6+v]),v1=Math.max(Pp[o+v],Pp[o+3+v],Pp[o+6+v]);
      var a0=Math.floor((u0-mn[u])/cell),a1=Math.floor((u1-mn[u])/cell),b0=Math.floor((v0-mn[v])/cell),b1=Math.floor((v1-mn[v])/cell);
      if((a1-a0+1)*(b1-b0+1)>4000)continue; /* huge flat triangle guard handled below */
      for(var a=a0;a<=a1;a++)for(var b=b0;b<=b1;b++){var key=a+','+b,m=shell.idx[ax];(m[key]||(m[key]=[])).push(i);}
    }}
  var mesh=new THREE.Mesh(g,shellMat);mesh.renderOrder=10;shellGroup.add(mesh);
  if(n<200000)shellGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(g,30),edgeMat));
  applyShellMode();
}
function applyShellMode(){
  var m=ui.shell;shellGroup.visible=m!=='off';
  shellMat.transparent=m==='glass';shellMat.opacity=m==='glass'?0.22:1;shellMat.depthWrite=m!=='glass';
  var clip=m==='cut'?[cutPlane]:[];shellMat.clippingPlanes=clip;edgeMat.clippingPlanes=clip;
  if(shell.n)cutPlane.constant=(shell.box.min.z+shell.box.max.z)/2;
  shellMat.needsUpdate=true;edgeMat.needsUpdate=true;requestRender();
}
/* crossings of the axis-parallel line through point p with the shell; returns coordinates along `ax` */
function crossings(p,ax){
  if(!shell.n)return [];
  var u=(ax+1)%3,v=(ax+2)%3,pu=p[u]+0.0113,pv=p[v]+0.0071,key=Math.floor((pu-shell.mn[u])/shell.cell)+','+Math.floor((pv-shell.mn[v])/shell.cell);
  var list=shell.idx[ax][key],out=[],T=shell.T;if(!list)return out;
  for(var k=0;k<list.length;k++){var o=list[k]*9,au=T[o+u],av=T[o+v],bu=T[o+3+u],bv=T[o+3+v],cu=T[o+6+u],cv=T[o+6+v];
    var d=(bv-cv)*(au-cu)+(cu-bu)*(av-cv);if(Math.abs(d)<1e-9)continue;
    var w0=((bv-cv)*(pu-cu)+(cu-bu)*(pv-cv))/d,w1=((cv-av)*(pu-cu)+(au-cu)*(pv-cv))/d,w2=1-w0-w1;
    if(w0<0||w1<0||w2<0)continue;out.push(w0*T[o+ax]+w1*T[o+3+ax]+w2*T[o+6+ax]);}
  return out;
}
/* is a point in the usable space? solid model: inside the volume. hollow model: surrounded by walls and not inside wall material */
function pointState(p){
  var dirs=0,odd=false;
  for(var ax=0;ax<3;ax++){var c=crossings(p,ax),pos=0,neg=0;for(var i=0;i<c.length;i++){if(c[i]>p[ax])pos++;else neg++;}
    if(pos)dirs++;if(neg)dirs++;if(ax===1)odd=(pos&1)===1;}
  if(shell.kind==='solid')return odd?'in':'out';
  if(odd)return 'wall';
  return dirs>=4?'in':'out';
}
/* frame mode: the model is a central structure that parts mount on. Only parts that cut into its material collide; nothing is "outside". */
function frameTest(r){var n=[0,1,2].map(function(a){return Math.max(2,Math.min(5,Math.ceil((r.max[a]-r.min[a])/40)+1));}),e=0.6;
  for(var i=0;i<n[0];i++)for(var j=0;j<n[1];j++)for(var k=0;k<n[2];k++){var p=[r.min[0]+e+(r.max[0]-r.min[0]-2*e)*i/(n[0]-1),r.min[1]+e+(r.max[1]-r.min[1]-2*e)*j/(n[1]-1),r.min[2]+e+(r.max[2]-r.min[2]-2*e)*k/(n[2]-1)];
    var c=crossings(p,1),pos=0;for(var q=0;q<c.length;q++)if(c[q]>p[1])pos++;if(pos&1){r.sHit=true;return;}}}
function shellTest(r){
  r.sHit=false;r.sOut=false;if(!shell.n)return;if(shell.role==='frame'){frameTest(r);return;}
  var mn=r.min,mx=r.max,e=0.6,pts=[[(mn[0]+mx[0])/2,(mn[1]+mx[1])/2,(mn[2]+mx[2])/2]];
  for(var i=0;i<8;i++)pts.push([i&1?mx[0]-e:mn[0]+e,i&2?mx[1]-e:mn[1]+e,i&4?mx[2]-e:mn[2]+e]);
  var nOut=0,nWall=0;pts.forEach(function(p){var s=pointState(p);if(s==='out')nOut++;else if(s==='wall')nWall++;});
  if(nWall||(nOut&&nOut<pts.length))r.sHit=true;else if(nOut)r.sOut=true;
}

/* ---------- parts ---------- */
var unitEdges=new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1));
var _m4=new THREE.Matrix4(),_q=new THREE.Quaternion(),_v=new THREE.Vector3();
function halfExtents(size,q){_q.set(q[0],q[1],q[2],q[3]);var e=_m4.makeRotationFromQuaternion(_q).elements,a=size[0]/2,b=size[1]/2,c=size[2]/2;
  return [Math.abs(e[0])*a+Math.abs(e[4])*b+Math.abs(e[8])*c,Math.abs(e[1])*a+Math.abs(e[5])*b+Math.abs(e[9])*c,Math.abs(e[2])*a+Math.abs(e[6])*b+Math.abs(e[10])*c];}
function buildRuntime(){SPIN_SIG=spinSig();
  Object.keys(RT).forEach(function(k){var r=RT[k];partsGroup.remove(r.root);scene.remove(r.outline);r.tag.remove();r.root.traverse(function(o){if(o.geometry&&o.geometry!==unitEdges)o.geometry.dispose();});});
  RT={};
  INST.forEach(function(inst){
    var p=inst.part,s=psize(p),ca=cylAxis(p),root=new THREE.Group(),block=new THREE.Group(),detail=new THREE.Group();
    var bm=new THREE.MeshStandardMaterial({color:catColor(p.cat),roughness:0.7}),bg;
    if(ca>=0){var rad=Math.max(s[(ca+1)%3],s[(ca+2)%3])/2;bg=new THREE.CylinderGeometry(rad,rad,s[ca],40);if(ca===0)bg.rotateZ(PI/2);else if(ca===2)bg.rotateX(PI/2);}
    else bg=new THREE.BoxGeometry(s[0],s[1],s[2]);
    block.add(new THREE.Mesh(bg,bm));block.add(new THREE.LineSegments(new THREE.EdgesGeometry(bg,30),new THREE.LineBasicMaterial({color:0x10151c,transparent:true,opacity:0.7})));
    var hasMesh=p.mesh&&geo[p.mesh.id];
    if(hasMesh){var mg=transformGeo(geo[p.mesh.id],p.mesh,true);detail.add(new THREE.Mesh(mg,new THREE.MeshStandardMaterial({color:catColor(p.cat),roughness:0.55,metalness:0.1,side:THREE.DoubleSide})));
      if(mg.attributes.position.count<300000)detail.add(new THREE.LineSegments(new THREE.EdgesGeometry(mg,35),new THREE.LineBasicMaterial({color:0x10151c,transparent:true,opacity:0.5})));}
    root.add(block);root.add(detail);partsGroup.add(root);
    var sp=spinSpec(p,hasMesh?mg:null);if(sp){seeThrough(root,0.35);var rg=spinRing(sp,'#3a4250');rg.traverse(function(o){o.userData.ring=1;});root.add(rg);}
    var outline=new THREE.LineSegments(unitEdges,new THREE.LineBasicMaterial({color:0x1c3f8f,depthTest:false,transparent:true}));outline.renderOrder=30;outline.visible=false;scene.add(outline);
    var tag=el('div','tag',inst.label);tag.hidden=true;$('#tags').appendChild(tag);
    RT[inst.iid]={inst:inst,root:root,block:block,detail:detail,hasMesh:!!hasMesh,outline:outline,tag:tag,min:[0,0,0],max:[0,0,0],cyl:-1,hit:false,out:false};
  });
}
function syncItem(iid){
  var r=RT[iid],it=P.work.items[iid],p=r.inst.part;
  r.root.visible=it.on;r.root.position.set(it.p[0],it.p[1],it.p[2]);r.root.quaternion.set(it.q[0],it.q[1],it.q[2],it.q[3]);
  var det=ui.mode==='detail'&&r.hasMesh;r.detail.visible=det;r.block.visible=!det;
  var h=halfExtents(psize(p),it.q);for(var i=0;i<3;i++){r.min[i]=it.p[i]-h[i];r.max[i]=it.p[i]+h[i];}
  r.cyl=-1;var ca=cylAxis(p);
  if(ca>=0){_v.set(ca===0?1:0,ca===1?1:0,ca===2?1:0).applyQuaternion(_q.set(it.q[0],it.q[1],it.q[2],it.q[3]));var a=[Math.abs(_v.x),Math.abs(_v.y),Math.abs(_v.z)];r.cyl=a.indexOf(Math.max.apply(null,a));}
}
/* a part that collides or sits outside glows red / orange instead of getting a box; the box is only for the selected part */
function tintPart(r){var c=r.hit?theme.crit:r.out?theme.warn:null;r.root.traverse(function(o){if(o.isMesh&&o.material&&o.material.emissive){if(c){o.material.emissive.set(c);o.material.emissiveIntensity=0.55;}else o.material.emissive.setRGB(0,0,0);}});}
function syncAll(){INST.forEach(function(i){syncItem(i.iid);});runChecks();requestRender();}

/* ================= checks ================= */
var checks={placed:0,mass:0,cog:null,ref:[0,0],pairs:[],outs:[],rules:[],links:[]};
var linkGroup=new THREE.Group();scene.add(linkGroup);linkGroup.renderOrder=25;
/* ================= flexible cables: a sagging twisted pair (power, data) or a single hose (water and the rest); thickness follows the current (a=) ================= */
var VCOL=[[500,'#c62828'],[40,'#e8711a'],[20,'#b8860b'],[10,'#2e8b57'],[6,'#0f8f8f'],[0.1,'#2f6fd6']];
function mute(c,k){return '#'+new THREE.Color(c).lerp(new THREE.Color('#8a8f96'),k===undefined?0.22:k).getHexString();}
function cableCols(rl,ok){var k=rl.k||'data',v=String(rl.v||'').toLowerCase(),c2=KCOL[k]||KCOL.other,c1=null;
  if(k==='power'){c1='#2b2e33';var n=parseFloat(v);if(isFinite(n))for(var i=0;i<VCOL.length;i++)if(n>=VCOL[i][0]){c2=VCOL[i][1];break;}}
  else if(k==='data'){c1='#a3a8ae';c2=/eth|rj45|poe/.test(v)?'#7b3fbf':/can/.test(v)?'#555f66':/pwm|gpio|servo/.test(v)?'#9a5a2f':KCOL.data;}
  if(!ok)c2=theme.crit||'#c62828';return c1?[mute(c1),mute(c2)]:[mute(c2)];}
/* strand thickness: about the square root of the current, the way wire gauges grow */
function cableF(rl){var k=rl.k||'data';if(k==='data')return 0.7;var a=num(rl.a,0);return a>0?Math.min(3.6,0.75+0.35*Math.sqrt(a)):(k==='power'?1:1.2);}
function cableCurve(pts){var P3=[],up=new THREE.Vector3(0,1,0);for(var s=0;s<pts.length-1;s++){var A=pts[s],B=pts[s+1],len=A.distanceTo(B),sag=Math.min(len*0.1,90),n=Math.max(4,Math.min(14,Math.round(len/25)));
    for(var i=(s?1:0);i<=n;i++){var u=i/n,p=A.clone().lerp(B,u);p.addScaledVector(up,-4*u*(1-u)*sag);P3.push(p);}}
  return P3.length<2?null:new THREE.CatmullRomCurve3(P3,false,'centripetal');}
/* the meshes of one cable; cache = {key:geometries} so a redrawn sketch reuses them */
function cableSpec(rl,ok,rad0){var cols=cableCols(rl,ok),two=cols.length>1;return {cols:cols,two:two,rs:rad0*cableF(rl)*(two?0.55:0.8)};}
function cableMeshes(rl,pts,rad0,ok,MAT,op,cache){var S=cableSpec(rl,ok,rad0);return cableBuild(pts,S.cols,S.rs,S.two,MAT,op,cache);}
/* the meshes of one cable from its points, colours and strand radius (also runs inside the exported page) */
function cableBuild(pts,cols,rs,two,MAT,op,cache){var cur=cableCurve(pts);if(!cur)return [];var len=cur.getLength();if(len<1)return [];
  var key=pts.map(function(p){return p.x.toFixed(1)+','+p.y.toFixed(1)+','+p.z.toFixed(1);}).join('|')+'|'+rs.toFixed(2)+'|'+two,geos=cache&&cache[key];
  if(!geos){geos=[];var pitch=rs*16,N=Math.max(24,Math.min(600,Math.round(len/pitch*10))),fr=cur.computeFrenetFrames(N,false);
    for(var s=0;s<(two?2:1);s++){var sp=[];for(var i=0;i<=N;i++){var c=cur.getPointAt(i/N);if(two){var th=2*Math.PI*(len/pitch)*(i/N)+s*Math.PI,o=rs*0.95;c.addScaledVector(fr.normals[i],Math.cos(th)*o).addScaledVector(fr.binormals[i],Math.sin(th)*o);}sp.push(c);}
      geos.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp),N*2,rs,7,false));}
    if(cache)cache[key]=geos;}
  if(cache)cache.__used[key]=1;
  var out=[];geos.forEach(function(g,s){var m=new THREE.Mesh(g,new MAT({color:cols[s],transparent:op<1,opacity:op}));m.renderOrder=25;m.userData.cable=1;out.push(m);
    /* a faint copy drawn over the parts, so a cable that runs behind or inside a part still shows */
    var x=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:cols[s],transparent:true,opacity:0.16*op,depthTest:false,depthWrite:false}));x.renderOrder=24;x.userData.cable=1;out.push(x);});
  [pts[0],pts[pts.length-1]].forEach(function(P0){var e=new THREE.Mesh(new THREE.SphereGeometry(rs*(two?1.35:1.05),10,8),new MAT({color:'#3a3d42',transparent:op<1,opacity:op}));e.position.copy(P0);e.renderOrder=26;out.push(e);});
  return out;}
function cacheSweep(cache){Object.keys(cache).forEach(function(k){if(k==='__used')return;if(!cache.__used[k]){cache[k].forEach(function(g){g.dispose();});delete cache[k];}});cache.__used={};}
/* a work-space point on a part, moved to where that part sits in the sketch */
var _cq=new THREE.Quaternion(),_cq2=new THREE.Quaternion();
function toSketch(p,iid){if(!iid)return p.clone();var w=P.work.items[iid],s=skItem(iid);if(!w||!s||!w.p)return p.clone();
  var v=p.clone().sub(new THREE.Vector3(w.p[0],w.p[1],w.p[2])).applyQuaternion(_cq.set(w.q[0],w.q[1],w.q[2],w.q[3]).invert());return v.applyQuaternion(_cq2.set(s.q[0],s.q[1],s.q[2],s.q[3])).add(new THREE.Vector3(s.p[0],s.p[1],s.p[2]));}
function drawLinks(){
  while(linkGroup.children.length){var c=linkGroup.children.pop();c.geometry.dispose();c.material.dispose();}
  document.querySelectorAll('.ltag').forEach(function(e){e.remove();});
  linkGroup.visible=ui.links;if(!ui.links)return;var sb=sceneBounds(),LSPAN=sb.isEmpty()?500:sb.getSize(new THREE.Vector3()).length();
  onList().forEach(function(i){portsOf(i.part.id).forEach(function(q){var w=portWorld(q,i.iid),pm=new THREE.Mesh(new THREE.SphereGeometry(Math.max(2.5,LSPAN*0.004),12,8),new THREE.MeshBasicMaterial({color:theme.accent,depthTest:false}));pm.position.set(w[0],w[1],w[2]);pm.renderOrder=27;linkGroup.add(pm);});});
  checks.links.forEach(function(l,n){if(l.missing)return;var a=l.a,b=l.pt,hot=selected&&(l.from===selected||l.to===selected);
    /* a thin tube sized to the scene, so connections stay visible at any zoom; drawn over the parts */
    var rad=Math.max(1,LSPAN*0.002),m=new THREE.MeshBasicMaterial({color:'#3a3d42',transparent:true,opacity:selected&&!hot?0.3:0.9});
    var pts=(l.path||[a,b]).map(function(x){return new THREE.Vector3(x[0],x[1],x[2]);});
    cableMeshes(l.rl,pts,Math.max(0.6,LSPAN*0.0009)*(hot?1.35:1),l.ok,THREE.MeshLambertMaterial,selected&&!hot?0.3:1,null).forEach(function(c){linkGroup.add(c);});
    if(pts.length>2){var wm=new THREE.Mesh(new THREE.BoxGeometry(rad*4,rad*4,rad*4),m);wm.position.copy(pts[1]);wm.renderOrder=26;linkGroup.add(wm);}
    if(hot||!l.ok){var tg=el('div','ltag'+(l.ok?'':' bad'));if(l.mode!=='cable')tg.appendChild(el('span','',t('m_'+l.mode)+' '));var tn=el('span','',fmt(l.len)+' / '+fmt(l.max));tn.dir='ltr';tg.appendChild(tn);tg.dataset.n=n;$('#tags').appendChild(tg);}});
}
function updateLtags(){var w=vp.clientWidth,h=vp.clientHeight;document.querySelectorAll('.ltag').forEach(function(e){var l=checks.links[+e.dataset.n];if(!ui.ltags||!ui.links||!l||l.missing||!P.work.items[l.from]){e.hidden=true;return;}e.hidden=false;var a=l.a,b=l.pt;_v.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2).project(camera);e.style.left=((_v.x+1)/2*w)+'px';e.style.top=((1-_v.y)/2*h)+'px';});}
function cylBox(c,b){var ax=c.cyl,u=(ax+1)%3,v=(ax+2)%3,cu=(c.min[u]+c.max[u])/2,cv=(c.min[v]+c.max[v])/2,r=(c.max[u]-c.min[u])/2-0.3;
  var du=Math.max(b.min[u]-cu,0,cu-b.max[u]),dv=Math.max(b.min[v]-cv,0,cv-b.max[v]);return du*du+dv*dv<r*r;}
function collide(a,b){var e=0.3;for(var i=0;i<3;i++)if(a.max[i]-e<=b.min[i]||b.max[i]-e<=a.min[i])return false;
  if(a.cyl>=0&&b.cyl<0)return cylBox(a,b);if(b.cyl>=0&&a.cyl<0)return cylBox(b,a);return true;}
function gap(a,b){var s=0;for(var i=0;i<3;i++){var d=Math.max(a.min[i]-b.max[i],b.min[i]-a.max[i],0);s+=d*d;}return Math.sqrt(s);}
function onList(){return INST.filter(function(i){return P.work.items[i.iid].on;});}
function activePoints(){return (P.points||[]).filter(function(q){return !q.part&&(!q.shellId||q.shellId===P.work.shellId);});}
/* ids typed in a sheet may use _ where the site stored - (or the reverse); compare loosely */
function nk(x){return String(x||'').toLowerCase().trim().replace(/[\s_\-]+/g,'-');}
function targets(tg,self){var k=nk(tg);if(!k)return [];
  var pts=activePoints().filter(function(q){return nk(q.id)===k||nk(q.name)===k;}).map(function(q){return {min:q.p,max:q.p,cyl:-1};});if(pts.length)return pts;
  return onList().filter(function(i){return i.iid!==self&&(nk(i.part.id)===k||nk(i.part.name)===k||nk(i.part.cat)===k);}).map(function(i){return RT[i.iid];});}
/* connections: each link rule joins a part to its nearest placed target (part, category or marked point) */
function linkOf(inst,rl){var D=linkMax(rl),m=rl.m||'cable',k=nk(rl.t),o={rl:rl,from:inst.iid,to:null,pt:null,a:null,name:rl.t||'—',max:D,kind:rl.k||'data',mode:m,len:0,ok:false,missing:true,why:''};
  var pa=rl.pa?portByKey(rl.pa,inst.part.id):null,A=pa?portWorld(pa,inst.iid):P.work.items[inst.iid].p;o.a=A;
  if(!k)return o;var C=linkCands(rl),tpb=null,ch=pairPick(rl,inst,C);
  function where(c){if(c.inst){if(c.inst.iid===inst.iid||!P.work.items[c.inst.iid].on)return null;var pb=rl.pb?portByKey(rl.pb,c.inst.part.id):null;return {p:pb?portWorld(pb,c.inst.iid):P.work.items[c.inst.iid].p,pb:pb};}if(c.pt)return {p:c.pt.p,pb:c.frame?c.pt:null};return shell.n?{p:shell.cen,pb:null}:null;}
  if(ch<0){var best=Infinity;C.forEach(function(c,ix){var w=where(c);if(!w)return;var L=dist3(A,w.p);if(L<best){best=L;ch=ix;}});}
  var cw=ch>=0?where(C[ch]):null;if(cw){var cc=C[ch];o.pt=cw.p;tpb=cw.pb;o.to=cc.inst?cc.inst.iid:null;o.name=cc.label+(cc.inst&&cw.pb?' · '+cw.pb.name:'');}
  if(!o.pt)return o;o.missing=false;
  var ra=RT[inst.iid],rb=o.to?RT[o.to]:{min:o.pt,max:o.pt,cyl:-1},W=m==='via'?wayPoint(rl.w,A,o.pt):null;if(m==='via'&&!W){o.missing=true;o.why='noWay';o.path=[A,o.pt];return o;}
  /* without a port, a connection starts and ends on the surface of the parts' boxes, not at their centres */
  var SA=pa?A:clampBox(ra,W||(o.to&&!tpb?boxCen(rb):o.pt)),SB=tpb||!o.to?o.pt:clampBox(rb,W||SA);
  var flex=m==='cable'||m==='rigid'||m==='via',EA=flex?SA:A,EB=flex?SB:o.pt,B00=o.pt;
  if(m==='at'){EA=pa?A:[(ra.min[0]+ra.max[0])/2,ra.min[1],(ra.min[2]+ra.max[2])/2];EB=tpb||!o.to?B00:[(rb.min[0]+rb.max[0])/2,rb.max[1],(rb.min[2]+rb.max[2])/2];SA=EA;SB=EB;B00=EB;}
  o.a=SA;o.pt=SB;o.path=W?[SA,W,SB]:[SA,SB];
  var ev=relEval(ra,rb,m,D,EA,EB,!!(pa||tpb),W,[inst.iid,o.to]);o.len=ev.len;o.ok=ev.ok;o.why=ev.why;o.exc=ev.ok?0:ev.exc;o.ports=!!(pa||tpb);o.A0=EA;o.B0=flex?EB:B00;return o;}
/* everything a link rule can land on, in a stable order: marked points, units of parts, or the frame model (its points, else its centre) */
/* "arm 2" on a part with 6 copies = the whole family arm 1..arm 6, in number order */
function ptFamily(pts,rl){if(pts.length!==1)return pts;var own=P.parts.filter(function(p){return (p.rules||[]).indexOf(rl)>=0;})[0];if(!own||unitCount(own)<2)return pts;
  var m=String(pts[0].name).trim().match(/^(.*?)[\s_-]*(\d+)$/);if(!m||!m[1])return pts;var base=nk(m[1]);
  var fam=activePoints().filter(function(q){var mm=String(q.name).trim().match(/^(.*?)[\s_-]*(\d+)$/);return mm&&nk(mm[1])===base;});
  if(fam.length<2)return pts;return fam.sort(function(a,b){return +a.name.match(/(\d+)\s*$/)[1]-(+b.name.match(/(\d+)\s*$/)[1]);});}
function linkCands(rl){var k=nk(rl.t);if(!k)return [];
  var pts=ptFamily(activePoints().filter(function(q){return nk(q.id)===k||nk(q.name)===k;}),rl);if(pts.length)return pts.map(function(q,i){return {pt:q,label:'◎ '+q.name+(pts.length>1?' '+(i+1):'')};});
  var ins=INST.filter(function(i){return nk(i.part.id)===k||nk(i.part.name)===k||nk(i.part.cat)===k;});if(ins.length)return ins.map(function(i){return {inst:i,label:i.label};});
  var fp=framePart();if(fp&&(k===nk(fp.id)||k===nk(fp.name))){var fq=rl.pb?ptFamily(activePoints().filter(function(q){return nk(q.id)===nk(rl.pb)||nk(q.name)===nk(rl.pb);}),rl):[];
    return fq.length?fq.map(function(q,i){return {pt:q,frame:fp,label:'◎ '+q.name+(fq.length>1?' '+(i+1):'')};}):[{frame:fp,label:fp.name}];}
  return [];}
function unitIx(iid){var x=String(iid).split('#')[1];return x?+x:1;}
function unitCount(p){return Math.max(1,Math.round(num(p.qty,1)));}
/* a part with several copies: copy i goes to target i when the counts match, or where the unit map says; -1 = nearest */
function pairPick(rl,inst,C){var n=unitCount(inst.part),ux=unitIx(inst.iid);if(n<2||C.length<2)return -1;var mp=rl.u&&rl.u[ux-1];if(mp)return mp<=C.length?mp-1:-1;return C.length===n?ux-1:-1;}
function boxCen(r){return [(r.min[0]+r.max[0])/2,(r.min[1]+r.max[1])/2,(r.min[2]+r.max[2])/2];}
function clampBox(r,p){return [0,1,2].map(function(a){return Math.max(r.min[a],Math.min(r.max[a],p[a]));});}
/* a waypoint is a marked point, or a port on whichever unit of its part is closest to the route */
function wayPoint(key,A,B){if(!key)return null;var k=nk(key),q=(P.points||[]).filter(function(x){return nk(x.id)===k||nk(x.name)===k;})[0];if(!q)return null;if(!q.part)return q.p;
  var best=null,bd=Infinity;onList().forEach(function(i){if(i.part.id!==q.part)return;var w=portWorld(q,i.iid),d=Math.hypot(w[0]-A[0],w[1]-A[1],w[2]-A[2])+Math.hypot(w[0]-B[0],w[1]-B[1],w[2]-B[2]);if(d<bd){bd=d;best=w;}});return best;}
/* does the straight segment A-B pass through a placed part other than the two it joins */
function segBlocked(A,B,skip){return onList().some(function(i){if(skip.indexOf(i.iid)>=0)return false;var r=RT[i.iid],t0=0,t1=1;
  for(var a=0;a<3;a++){var d=B[a]-A[a],lo=r.min[a]+0.5,hi=r.max[a]-0.5;if(lo>hi)return false;if(Math.abs(d)<1e-9){if(A[a]<lo||A[a]>hi)return false;}else{var u=(lo-A[a])/d,v=(hi-A[a])/d;if(u>v){var tt=u;u=v;v=tt;}t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1)return false;}}return true;});}
/* how well two parts meet a connection mode; ra = the part that owns the rule */
function dist3(A,B){return Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]);}
function relEval(ra,rb,m,D,A,B,usePorts,W,skip){
  if(m==='cable'){var L=dist3(A,B);return {len:L,ok:L<=D+0.5,why:'',exc:Math.max(0,L-D)};}
  if(m==='via'){var Lv=dist3(A,W)+dist3(W,B);return {len:Lv,ok:Lv<=D+0.5,why:'',exc:Math.max(0,Lv-D)};}
  if(m==='rigid'){var Lr=dist3(A,B),bl=segBlocked(A,B,skip||[]);return {len:Lr,ok:Lr<=D+0.5&&!bl,why:bl?'blocked':'',exc:Math.max(0,Lr-D)+(bl?40:0)};}
  if(m==='at'){var La=dist3(A,B);return {len:La,ok:La<=D+0.5,why:'',exc:Math.max(0,La-D)};}
  if(m==='touch'){var g=usePorts?dist3(A,B):gap(ra,rb);return {len:g,ok:g<=D+0.5,why:'',exc:Math.max(0,g-D)};}
  if(m==='inside'){var cl=Infinity;for(var ax=0;ax<3;ax++)cl=Math.min(cl,ra.min[ax]-rb.min[ax],rb.max[ax]-ra.max[ax]);return {len:cl,ok:cl>=D-0.5,why:cl<D-0.5?'sticksOut':'',exc:Math.max(0,D-cl)};}
  if(m==='axis'){var df=[Math.abs(B[0]-A[0]),Math.abs(B[1]-A[1]),Math.abs(B[2]-A[2])].sort(function(x,y){return x-y;}),off=Math.hypot(df[0],df[1]);return {len:off,ok:off<=D+0.5,why:'',exc:Math.max(0,off-D)};}
  if(m==='beside'){var gb=gap(ra,rb),vo=Math.min(ra.max[1],rb.max[1])-Math.max(ra.min[1],rb.min[1]);return {len:gb,ok:gb<=D+0.5&&vo>0.5,why:vo>0.5?'':'notLevel',exc:Math.max(0,gb-D)+(vo>0.5?0:20-vo)};}
  var up=m==='above'?ra:rb,dn=m==='above'?rb:ra,dy=up.min[1]-dn.max[1],ov=up.min[0]<dn.max[0]-0.5&&up.max[0]>dn.min[0]+0.5&&up.min[2]<dn.max[2]-0.5&&up.max[2]>dn.min[2]+0.5;
  var why=dy<-0.5?'wrongSide':!ov?'noOverlap':'',hx=Math.hypot((up.min[0]+up.max[0])/2-(dn.min[0]+dn.max[0])/2,(up.min[2]+up.max[2])/2-(dn.min[2]+dn.max[2])/2);
  return {len:Math.max(dy,0),ok:dy>=-0.5&&dy<=D+0.5&&ov,why:why,dy:dy,ov:ov,exc:(dy<-0.5?20-dy:Math.max(0,dy-D))+(ov?0:20+hx*0.5)};}
function relScore(ra,rb,m,D,A,B,W,skip){var ev=relEval(ra,rb,m,D,A,B,false,W,skip);
  if(m==='cable'||m==='via'||m==='rigid')return ev.exc*3+ev.len*0.2;if(m==='touch'||m==='axis'||m==='beside')return ev.exc*3+ev.len*0.5;if(m==='inside')return ev.exc*6+Math.hypot((ra.min[0]+ra.max[0]-rb.min[0]-rb.max[0])/2,(ra.min[2]+ra.max[2]-rb.min[2]-rb.max[2])/2)*0.05;
  var h=Math.hypot((ra.min[0]+ra.max[0])/2-(rb.min[0]+rb.max[0])/2,(ra.min[2]+ra.max[2])/2-(rb.min[2]+rb.max[2])/2);
  return (ev.dy<-0.5?300-ev.dy*3:Math.max(0,ev.dy-D)*3)+(ev.ov?0:200)+h*0.3;}
function insideRule(a,b){return (a.rules||[]).some(function(rl){var d=ruleDef(rl.r),k=nk(rl.t);return d&&d.base==='link'&&rl.m==='inside'&&k&&(k===nk(b.id)||k===nk(b.name)||k===nk(b.cat));});}
function nested(a,b){return insideRule(a,b)||insideRule(b,a);}
function allLinks(){var out=[];onList().forEach(function(i){(i.part.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(d&&d.base==='link')out.push(linkOf(i,rl));});});return out;}
function refPoint(){
  var xs=[],zs=[];onList().forEach(function(i){if((i.part.rules||[]).some(function(r){var d=ruleDef(r.r);return d&&d.base==='ref';})){var it=P.work.items[i.iid];xs.push(it.p[0]);zs.push(it.p[2]);}});
  if(xs.length)return [xs.reduce(function(a,b){return a+b;},0)/xs.length,zs.reduce(function(a,b){return a+b;},0)/zs.length,true];
  return [num(P.ref.x,0),num(P.ref.z,0),false];
}
function envelope(){
  if(shell.n)return {y0:shell.box.min.y,y1:shell.box.max.y,x0:shell.box.min.x,x1:shell.box.max.x,z0:shell.box.min.z,z1:shell.box.max.z};
  var e={y0:Infinity,y1:-Infinity,x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity};
  onList().forEach(function(i){var r=RT[i.iid];e.x0=Math.min(e.x0,r.min[0]);e.x1=Math.max(e.x1,r.max[0]);e.y0=Math.min(e.y0,r.min[1]);e.y1=Math.max(e.y1,r.max[1]);e.z0=Math.min(e.z0,r.min[2]);e.z1=Math.max(e.z1,r.max[2]);});
  return isFinite(e.y0)?e:null;
}
function cogOf(mode){var m=0,cx=0,cy=0,cz=0,keep=fill;fill=mode;if(shell.n&&shell.mass>0){m=shell.mass;cx=m*shell.cen[0];cy=m*shell.cen[1];cz=m*shell.cen[2];}onList().forEach(function(i){var it=P.work.items[i.iid],k=pmass(i.part);m+=k;cx+=k*it.p[0];cy+=k*it.p[1];cz+=k*it.p[2];});fill=keep;return m>0?[cx/m,cy/m,cz/m,m]:null;}
/* rule violations for one placed instance; returns array of text */
function ruleIssues(inst,env,ref){
  var out=[],r=RT[inst.iid],it=P.work.items[inst.iid],c=it.p;
  (inst.part.rules||[]).forEach(function(rl){
    var d=ruleDef(rl.r);if(!d)return;var D=num(rl.d,d.ds||0),bad=false;
    if(d.base==='low'&&env)bad=c[1]>env.y0+(env.y1-env.y0)/3+0.5;
    else if(d.base==='high'&&env)bad=c[1]<env.y1-(env.y1-env.y0)/3-0.5;
    else if(d.base==='near'){var ts=targets(rl.t,inst.iid);if(ts.length)bad=Math.min.apply(null,ts.map(function(x){return gap(r,x);}))>D+0.5;}
    else if(d.base==='far'){var tf=targets(rl.t,inst.iid);if(tf.length)bad=Math.min.apply(null,tf.map(function(x){return gap(r,x);}))<D-0.5;}
    else if(d.base==='link'){var lk=linkOf(inst,rl);if(lk.missing){out.push(ruleName(rl)+t('linkMissing'));return;}if(!lk.ok){out.push(ruleName(rl)+(lk.why?' · '+t('w_'+lk.why):' ('+fmt(lk.len)+' '+t('dist')+')'));return;}}
    else if(d.base==='center')bad=Math.hypot(c[0]-ref[0],c[2]-ref[1])>D+0.5;
    else if(d.base==='wall'&&shell.n)bad=Math.min(r.min[0]-env.x0,env.x1-r.max[0],r.min[2]-env.z0,env.z1-r.max[2],r.min[1]-env.y0,env.y1-r.max[1])>D+0.5;
    else if(d.base==='clear')bad=onList().some(function(o){return o.iid!==inst.iid&&!nested(inst.part,o.part)&&gap(r,RT[o.iid])<D-0.5;});
    else if(d.base==='top')bad=onList().some(function(o){var q=RT[o.iid];return o.iid!==inst.iid&&q.min[1]>=r.max[1]-0.5&&q.min[0]<r.max[0]&&q.max[0]>r.min[0]&&q.min[2]<r.max[2]&&q.max[2]>r.min[2];});
    else if(d.base==='sym'){var sib=onList().filter(function(o){return o.part===inst.part;});if(sib.length>1&&sib[0]===inst){var sx=0,sz=0;sib.forEach(function(o){var q=P.work.items[o.iid].p;sx+=q[0]-ref[0];sz+=q[2]-ref[1];});bad=Math.hypot(sx,sz)>5;}}
    if(bad)out.push(ruleName(rl));
  });
  return out;
}
function runChecks(){
  var on=onList();INST.forEach(function(i){RT[i.iid].hit=false;RT[i.iid].out=false;});
  var cg=cogOf(fill);checks.placed=on.length;checks.mass=cg?cg[3]:0;checks.cog=cg;checks.ref=refPoint();
  checks.pairs=[];checks.outs=[];checks.rules=[];
  var env=envelope();
  for(var a=0;a<on.length;a++){var ra=RT[on[a].iid];
    for(var b=a+1;b<on.length;b++){var rb=RT[on[b].iid];if(!nested(on[a].part,on[b].part)&&collide(ra,rb)){ra.hit=rb.hit=true;checks.pairs.push([on[a].iid,on[b].iid]);}}
    if(!P.work.items[on[a].iid].ext&&shell.n){shellTest(ra);if(ra.sHit){ra.hit=true;checks.pairs.push([on[a].iid,null]);}else if(ra.sOut){ra.out=true;checks.outs.push(on[a].iid);}}
    ruleIssues(on[a],env,checks.ref).forEach(function(tx){checks.rules.push([on[a].iid,tx]);});
  }
  checks.links=allLinks();drawLinks();
  INST.forEach(function(i){var r=RT[i.iid],it=P.work.items[i.iid],show=it.on&&selected===i.iid;r.outline.visible=show;tintPart(r);
    if(show){r.outline.material.color.set(r.hit?theme.crit:r.out?theme.warn:theme.accent);
      r.outline.position.set((r.min[0]+r.max[0])/2,(r.min[1]+r.max[1])/2,(r.min[2]+r.max[2])/2);r.outline.scale.set(Math.max(r.max[0]-r.min[0],1),Math.max(r.max[1]-r.min[1],1),Math.max(r.max[2]-r.min[2],1));}});
  if(cg){cogGroup.visible=true;cogGroup.position.set(cg[0],cg[1],cg[2]);var d=cogGroup.getObjectByName('drop');d.scale.set(1,Math.max(cg[1],1),1);d.computeLineDistances();cogGroup.getObjectByName('ring').position.y=-cg[1]+1;}else cogGroup.visible=false;if(!ui.marks)cogGroup.visible=false;
  var top=env?env.y1+60:400;refGroup.position.set(checks.ref[0],0.6,checks.ref[1]);var cr=refGroup.getObjectByName('cross');cr.geometry.attributes.position.setY(5,top);cr.geometry.attributes.position.needsUpdate=true;cr.material.color.set(theme.accent);
}

/* ================= UI rendering ================= */
function setSeg(id,val){document.querySelectorAll('#'+id+' button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.v===val));});}
function btn(cls,text,fn){var b=el('button','btn '+cls,text);b.type='button';b.onclick=fn;return b;}
var toastT;function toast(msg){var e=$('#toast');e.textContent=msg;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){e.classList.remove('show');},3200);}
function confirmBox(msg,fn){$('#confirmTxt').textContent=msg;$('#confirmModal').hidden=false;$('#btnYes').onclick=function(){$('#confirmModal').hidden=true;fn();};$('#btnNo').onclick=function(){$('#confirmModal').hidden=true;};}
function renderProjects(){
  var s=$('#selProject');s.textContent='';projects.forEach(function(p){var o=el('option','',p.name);o.value=p.id;s.appendChild(o);});s.value=P.id;
  $('#projName').value=P.name;$('#refLabel').value=P.ref.label||'';$('#refX').value=num(P.ref.x,0);$('#refZ').value=num(P.ref.z,0);$('#tol').value=num(P.tol,10);
  $('#exBadge').hidden=!P.example;
}
function renderShells(){
  if(P)setTimeout(renderPoints,0);
  var ul=$('#shells');ul.textContent='';
  if(!P.shells.length)ul.appendChild(el('li','fine',t('noShell')));
  P.shells.forEach(function(S){var li=el('li','item'+(S.id===P.work.shellId?' sel':''));li.appendChild(el('span','nm',S.name));
    if(!geo[S.id])li.appendChild(el('span','mono','?'));
    li.onclick=function(){P.work.shellId=S.id;rebuildInst();buildRuntime();rebuildShell();syncAll();commit();renderShells();setView(ui.view);};ul.appendChild(li);});
  var S=curShell();$('#shSet').hidden=!S;
  if(S){$('#shName').value=S.name;$('#shUnit').value=S.unit;$('#shUp').value=S.up;$('#shTurn').value=S.turn;$('#shUnder').value=num(S.under,0);$('#shKind').value=S.kind||'hollow';$('#shRole').value=S.role||'shell';$('#shMass').value=num(S.mass,0)||'';var sp=$('#shPart');sp.textContent='';var o0=el('option','',t('noneOpt'));o0.value='';sp.appendChild(o0);P.parts.forEach(function(p){var o=el('option','',p.name);o.value=p.id;sp.appendChild(o);});sp.value=S.part||'';$('#shPartL').hidden=S.role!=='frame';var fp=framePart();$('#shMass').placeholder=fp?String(pmass(fp)):'0';
    var z=shell.box.getSize(new THREE.Vector3());$('#shSize').textContent=fmt(z.x)+' × '+fmt(z.y)+' × '+fmt(z.z)+' mm · '+shell.n+' △'+(fp&&!num(S.mass,0)?' · '+t('massFromRow',kg(shell.mass)):'');}
}
var trayT=null,trayLast=null;
/* the list is redrawn on each click, so a double click is detected by hand: two clicks on the same part within 450 ms */
function trayDbl(p){var n=Date.now(),hit=trayLast&&trayLast.id===p.id&&n-trayLast.t<450;trayLast=hit?null:{id:p.id,t:n};if(hit){clearTimeout(trayT);openPart(p);}return hit;}
function renderTray(){
  var box=$('#tray');box.textContent='';var fp=framePart();
  if(fp){var ful=el('ul','plain'),fli=el('li','item on');fli.dataset.pid=fp.id;fli.title=t('dblEdit');fli.appendChild(el('span','sw'));fli.lastChild.style.background=theme.accent;fli.appendChild(el('span','nm',fp.name+' · '+t('frameModel')));fli.appendChild(el('span','mono',kg(shell.mass||0)));fli.onclick=function(){if(!trayDbl(fp))toast(t('tFrameRow'));};ful.appendChild(fli);box.appendChild(ful);}
  if(!INST.length){box.appendChild(el('p','fine',t('noParts')));$('#trayCount').textContent='';return;}
  PREF.cat=PREF.cat||{};
  cats().forEach(function(c){
    var mem=INST.filter(function(i){return (i.part.cat||'—')===c;}),onN=mem.filter(function(i){return P.work.items[i.iid].on;}).length,bad=mem.some(function(i){return checks.pairs.some(function(pp){return pp[0]===i.iid||pp[1]===i.iid;});}),fo=!!PREF.cat[c];
    var hd=el('button','cath'+(fo?' folded':''));hd.type='button';hd.setAttribute('aria-expanded',String(!fo));hd.appendChild(el('span','fchev','▾'));var sw0=el('span','sw');sw0.style.background=catColor(c);hd.appendChild(sw0);hd.appendChild(el('b','',c));
    if(bad){var lb=el('span','led bad');lb.title=t('ledBad');hd.appendChild(lb);}hd.appendChild(el('span','ledn',onN+' / '+mem.length));
    hd.onclick=function(){PREF.cat[c]=!PREF.cat[c];savePref();renderTray();};box.appendChild(hd);if(fo)return;var ul=el('ul','plain');
    mem.forEach(function(i){
      var it=P.work.items[i.iid],li=el('li','item'+(it.on?' on':'')+(selected===i.iid?' sel':''));
      var sw=el('span','sw');sw.style.background=catColor(c);li.appendChild(sw);li.appendChild(el('span','nm',i.label));li.appendChild(el('span','mono',kg(num(i.part.mass,0))));
      if(it.on)li.appendChild(el('span','mono','✓'));
      li.dataset.pid=i.part.id;li.title=t('dblEdit');li.onclick=function(){if(trayDbl(i.part))return;if(it.on){select(i.iid);return;}clearTimeout(trayT);trayT=setTimeout(function(){placeAtHome(i.iid);selected=i.iid;runChecks();snapMounts();commit();},280);};ul.appendChild(li);});
    box.appendChild(ul);});
  $('#trayCount').textContent=checks.placed+' / '+INST.length;
}
function renderStatus(){
  var c=checks,cg=c.cog,dx=cg?cg[0]-c.ref[0]:0,dz=cg?cg[2]-c.ref[1]:0,a=Math.hypot(dx,dz),tol=num(P.tol,10);
  $('#cogNum').textContent=cg?fmt(a):'—';
  $('#cogSub').textContent=cg?t('cogLine',fmt(dx),fmt(dz))+' '+t('cogH',fmt(cg[1]))+(P.ref.label?' ('+P.ref.label+')':''):'';
  $('#balTxt').textContent=!cg?t('noCog'):a<=tol?t('balOk'):t('balOff');$('#balTxt').style.color=!cg?'':a<=tol?'var(--ok)':'var(--crit)';
  var hasVar=P.parts.some(function(p){return p.massE!==undefined&&p.massE!==''&&p.massE!==null;});$('#fillRow').hidden=!hasVar;setSeg('segFill',fill);
  if(hasVar&&cg){var f=cogOf('full'),e=cogOf('empty');$('#fillTxt').textContent=f&&e?t('fillLine',kg(f[3]),kg(e[3]))+' '+t('fillShift',fmt(Math.hypot(f[0]-e[0],f[2]-e[2])),fmt(Math.abs(f[1]-e[1]))):'';}else $('#fillTxt').textContent='';
  $('#massNum').textContent=c.mass.toFixed(2)+' kg';$('#partsNum').textContent=c.placed+' / '+INST.length;
  $('#colNum').textContent=c.pairs.length;$('#stCol').className='stat'+(c.pairs.length?' bad':'');
  $('#outNum').textContent=c.outs.length;$('#stOut').className='stat'+(c.outs.length?' warn':'');
  var ul=$('#issues');ul.textContent='';
  function add(cls,iid,text){var b=el('button');b.type='button';b.appendChild(el('span','dot '+cls));b.appendChild(el('span','',text));b.onclick=function(){select(iid);};var li=el('li');li.appendChild(b);ul.appendChild(li);}
  c.pairs.forEach(function(p){add('',p[0],INST_BY[p[0]].label+t('and')+(p[1]?INST_BY[p[1]].label:t('theShell')));});
  c.outs.forEach(function(i){add('w',i,INST_BY[i].label+t('isOut'));});
  c.rules.forEach(function(r){add('r',r[0],INST_BY[r[0]].label+': '+r[1]);});
  if(!ul.children.length)ul.appendChild(el('li','fine',t('none')));
  var lu=$('#links');lu.textContent='';var nb=c.links.filter(function(l){return !l.ok;}).length;$('#linkCount').textContent=c.links.length?(c.links.length-nb)+' / '+c.links.length:'';
  c.links.forEach(function(l){var b=el('button');b.type='button';var dt=el('span','dot');dt.style.background=l.ok?(KCOL[l.kind]||KCOL.other):'var(--crit)';b.appendChild(dt);
    b.appendChild(el('span','',INST_BY[l.from].label+' → '+l.name+' · '+(l.mode!=='cable'?t('m_'+l.mode)+' · ':'')+t('k_'+l.kind)));var nm=el('span','mono',l.missing?t('notPlaced'):fmt(l.len)+' / '+fmt(l.max)+' mm');if(!l.ok)nm.style.color='var(--crit)';nm.style.marginInlineStart='auto';b.appendChild(nm);
    b.onclick=function(){select(l.from);};var li=el('li');li.appendChild(b);lu.appendChild(li);});
  if(!c.links.length)lu.appendChild(el('li','fine',t('linkNone')));
  $('#chipName').textContent=P.work.name+(curShell()?' · '+curShell().name:'');
  $('#trayCount').textContent=c.placed+' / '+INST.length;
}
function renderInspector(){
  var box=$('#inspector');box.textContent='';
  if(!selected||!INST_BY[selected]){box.appendChild(el('p','fine',t('selEmpty')));return;}
  var inst=INST_BY[selected],p=inst.part,it=P.work.items[selected],s=psize(p);
  var nm=el('p','',inst.label);nm.style.cssText='margin:0;font-weight:600;font-size:15px';box.appendChild(nm);
  if(p.model)box.appendChild(el('p','fine',p.model));
  if(it.on&&it.why){var w=el('div','why');w.appendChild(el('span','lab',t('logic')));w.appendChild(el('p','',it.why));w.lastChild.style.margin='2px 0 0';box.appendChild(w);}
  var dl=el('dl','kv');[[t('size'),fmt(s[0])+' × '+fmt(s[1])+' × '+fmt(s[2])+' mm'],[t('weight'),kg(num(p.mass,0))+(p.massE!==undefined&&p.massE!==''&&p.massE!==null?' / '+kg(num(p.massE,0)):'')],[t('group'),p.cat||'—']].forEach(function(r){dl.appendChild(el('dt','',r[0]));dl.appendChild(el('dd','',r[1]));});box.appendChild(dl);
  var rw=el('div');(p.rules||[]).forEach(function(r){var d=ruleDef(r.r),sp=el('span','pill',(d&&d.base==='manual'?'☐ ':'')+ruleName(r));rw.appendChild(sp);});
  rw.appendChild(btn('small',t('editRules'),function(){openDrawer(p);}));rw.appendChild(btn('small',t('editPart'),function(){openPart(p);}));box.appendChild(rw);
  if(p.notes)box.appendChild(el('p','fine',p.notes));if(p.src)box.appendChild(el('p','fine',t('cSrc')+': '+p.src));
  if(!it.on){box.appendChild(btn('solid',t('place'),function(){placeAtHome(selected);commit();}));return;}
  var xyz=el('div','xyz');['X','Y','Z'].forEach(function(lab,i){var l=el('label','f');l.appendChild(el('span','',lab));var inp=el('input');inp.type='number';inp.step=ui.grid?5:1;inp.id='pos'+i;inp.value=fmt(it.p[i]);inp.disabled=it.lock;
    inp.addEventListener('change',function(){var v=Number(inp.value);if(!isFinite(v))return;if(!enforceOk(selected,function(){it.p[i]=v;})){inp.value=fmt(it.p[i]);return;}it.why=null;syncItem(selected);commit();});l.appendChild(inp);xyz.appendChild(l);});box.appendChild(xyz);
  /* rotation: drag the slider to turn by hand, type a number to be exact (degrees about X, Y, Z of the model) */
  var rh=el('div','row');rh.appendChild(el('span','lab',t('rotT')));box.appendChild(rh);
  var eu=new THREE.Euler().setFromQuaternion(new THREE.Quaternion(it.q[0],it.q[1],it.q[2],it.q[3]),'XYZ'),deg=[eu.x,eu.y,eu.z].map(function(v){var d=Math.round(v*1800/PI)/10;return d===-0?0:d;}),q0=null;
  var rg=el('div','rotg');rg.dir='ltr';var sl=[],nu=[];
  function setRot(i,v,live){var d=deg.slice();d[i]=v;if(!q0)q0=it.q.slice();var q=new THREE.Quaternion().setFromEuler(new THREE.Euler(d[0]*PI/180,d[1]*PI/180,d[2]*PI/180,'XYZ'));
    var nq=[q.x,q.y,q.z,q.w].map(function(n){return Math.round(n*1e6)/1e6;});
    if(live){it.q=nq;deg=d;syncItem(selected);runChecks();renderStatus();requestRender();return;}
    q0=null;it.q=nq;deg=d;it.why=null;syncItem(selected);resnapOwn(selected);commit();}
  ['X','Y','Z'].forEach(function(a,i){rg.appendChild(el('span','mono',a));var r=el('input');r.type='range';r.min='-180';r.max='180';r.step='1';r.value=String(deg[i]);r.disabled=it.lock;r.id='rot'+a;r.setAttribute('aria-label',t('rotT')+' '+a);
    var n=el('input');n.type='number';n.step='0.1';n.value=String(deg[i]);n.disabled=it.lock;n.id='rotN'+a;n.setAttribute('aria-label',t('rotT')+' '+a);
    r.oninput=function(){n.value=r.value;setRot(i,+r.value,true);};r.onchange=function(){setRot(i,+r.value,false);};
    n.onchange=function(){var v=Number(n.value);if(!isFinite(v))return;v=((v+180)%360+360)%360-180;setRot(i,Math.round(v*10)/10,false);};rg.appendChild(r);rg.appendChild(n);});box.appendChild(rg);
  var rr=el('div','row');['X','Y','Z'].forEach(function(a,i){var b=btn('small','90° '+a,function(){rotateSel(i);});b.disabled=it.lock;rr.appendChild(b);});
  rr.appendChild(btn('small',it.lock?t('unlock'):t('lock'),function(){it.lock=!it.lock;commit();}));rr.appendChild(btn('small danger',t('back'),function(){removeItem(selected);}));box.appendChild(rr);
  var ck=el('label','row fine');ck.style.flexWrap='nowrap';var cb=el('input');cb.type='checkbox';cb.id='extChk';cb.style.width='auto';cb.checked=it.ext;cb.onchange=function(){it.ext=cb.checked;commit();};ck.appendChild(cb);ck.appendChild(el('span','',t('skipShell')));box.appendChild(ck);
}
/* every card can fold; its light says whether something inside needs a look */
var FOLD_DEF={proj:1,files:1,cog:1,links:1,saved:1};
function initFolds(){PREF.fold=PREF.fold||{};document.querySelectorAll('section[data-fold]').forEach(function(sec){var k=sec.dataset.fold,hd=sec.querySelector(':scope>.head');if(!hd)return;hd.classList.add('fh');
    var lab=hd.querySelector('.lab'),fl=el('span','fl');fl.appendChild(el('span','fchev','▾'));var led=el('span','led');led.id='led_'+k;fl.appendChild(led);hd.insertBefore(fl,hd.firstChild);fl.appendChild(lab);var ln=el('span','ledn');ln.id='ledn_'+k;fl.appendChild(ln);
    hd.setAttribute('role','button');hd.tabIndex=0;var fo=PREF.fold[k]!==undefined?PREF.fold[k]:!!FOLD_DEF[k];sec.classList.toggle('folded',fo);hd.setAttribute('aria-expanded',String(!fo));
    function tog(){var f=!sec.classList.contains('folded');sec.classList.toggle('folded',f);hd.setAttribute('aria-expanded',String(!f));PREF.fold[k]=f;savePref();if(k==='parts'||k==='insp')requestRender();}
    hd.addEventListener('click',function(e){if(e.target.closest('button,input,select,a')&&!e.target.closest('.fl'))return;tog();});hd.addEventListener('keydown',function(e){if(e.target===hd&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tog();}});});}
function setLed(k,st,n,tip){var l=document.getElementById('led_'+k);if(!l)return;l.className='led'+(st?' '+st:'');l.title=tip||t(st==='bad'?'ledBad':st==='warn'?'ledWarn':st==='ok'?'ledOk':'ledNone');var nn=document.getElementById('ledn_'+k);if(nn)nn.textContent=n===undefined||n===null?'':String(n);}
function updateLeds(){if(!P||!checks)return;var c=checks,sel=selected&&INST_BY[selected];
  setLed('proj',remote&&remote.partial?'warn':'',null);
  setLed('files',shell.n?'ok':'',activePoints().length||null);
  setLed('parts',c.pairs.length?'bad':c.outs.length?'warn':c.placed?'ok':'',null);
  var cg=c.cog,a=cg?Math.hypot(cg[0]-c.ref[0],cg[2]-c.ref[1]):0;setLed('cog',!cg?'':a<=num(P.tol,10)?'ok':'bad',null);
  var ni=c.pairs.length+c.outs.length+c.rules.length;setLed('issues',c.pairs.length?'bad':ni?'warn':(c.placed?'ok':''),ni||null);
  var lb=c.links.filter(function(l){return !l.ok&&!l.missing;}).length,lm=c.links.filter(function(l){return l.missing;}).length;setLed('links',lb?'bad':lm?'warn':c.links.length?'ok':'',null);
  setLed('insp',!sel?'':c.pairs.some(function(pp){return pp[0]===selected||pp[1]===selected;})?'bad':c.outs.indexOf(selected)>=0?'warn':'ok',null);
  setLed('saved','',P.configs.length||null);}
function refreshPos(){if(!selected)return;var it=P.work.items[selected];for(var i=0;i<3;i++){var e=document.getElementById('pos'+i);if(e&&document.activeElement!==e)e.value=fmt(it.p[i]);}}
function summary(){var c=checks;return c.placed+'/'+INST.length+' · '+c.mass.toFixed(2)+' kg'+(c.cog?' · CoG '+fmt(Math.hypot(c.cog[0]-c.ref[0],c.cog[2]-c.ref[1]))+' mm':'')+' · '+c.pairs.length+'✕ '+c.outs.length+'△ '+c.rules.length+'●';}
function renderSaved(){
  var ul=$('#saved');ul.textContent='';$('#savedCount').textContent=P.configs.length||'';$('#cfgName').value=P.work.name;
  P.configs.forEach(function(c){var li=el('li','item');var d=el('span','nm');d.appendChild(el('b','',c.name));d.appendChild(el('div','mono',c.summary||''));d.style.whiteSpace='normal';li.appendChild(d);
    li.appendChild(btn('small',t('load'),function(e){e.stopPropagation();P.work=clone(c.state);P.work.name=c.name;P.work.cfgId=c.id;selected=null;rebuildInst();buildRuntime();rebuildShell();syncAll();commit();refreshUI();setView(ui.view);}));
    li.appendChild(btn('small danger','✕',function(e){e.stopPropagation();confirmBox(t('qDelCfg',c.name),function(){P.configs=P.configs.filter(function(x){return x!==c;});touch();renderSaved();});}));ul.appendChild(li);});
}
function refreshUI(){renderTray();renderInspector();renderStatus();renderSaved();renderMap();renderGraph();$('#btnUndo').disabled=histIdx<=0;$('#btnRedo').disabled=histIdx>=hist.length-1;
  ['togLabels','togGrid','togMagnet','togLinks','togEnforce','togOnly','togPts','togLtags','togMarks','togFloor'].forEach(function(id,i){$('#'+id).setAttribute('aria-pressed',String([ui.labels,ui.grid,ui.magnet,ui.links,ui.enforce,ui.onlyLinked,ui.pts,ui.ltags,ui.marks,ui.floor][i]));});applyVis();updateLeds();
  setSeg('segView',ui.view);setSeg('segShell',ui.shell);setSeg('segMode',ui.mode);}

/* ================= history ================= */
var hist=[],histIdx=-1;
function snap(){return JSON.stringify({w:P.work,p:P.parts,pt:P.points||[]});}
function histPush(){var s=snap();if(hist[histIdx]!==s){hist=hist.slice(0,histIdx+1);hist.push(s);if(hist.length>80)hist.shift();histIdx=hist.length-1;}}
var histT=null;function histLater(){clearTimeout(histT);histT=setTimeout(function(){if(!P)return;histPush();$('#btnUndo').disabled=histIdx<=0;$('#btnRedo').disabled=histIdx>=hist.length-1;},250);}
function commit(){histPush();runChecks();refreshUI();requestRender();touch();}
function restore(s){var o=JSON.parse(s);if(!o.w)o={w:o};P.work=o.w;if(o.p)P.parts=o.p;if(o.pt)P.points=o.pt;rebuildInst();buildRuntime();if(selected&&!INST_BY[selected])selected=null;rebuildShell();syncAll();renderPoints();runChecks();refreshUI();renderShells();if(!$('#partModal').hidden)renderPart();touch();}
function undo(){if(histIdx>0){histIdx--;restore(hist[histIdx]);}}
function redo(){if(histIdx<hist.length-1){histIdx++;restore(hist[histIdx]);}}

/* ================= selection, placing, dragging ================= */
function select(iid){selected=iid;runChecks();refreshUI();requestRender();}
function freeAt(iid){var r=RT[iid];syncItem(iid);if(INST.some(function(o){return o.iid!==iid&&P.work.items[o.iid].on&&!nested(INST_BY[iid].part,o.part)&&collide(r,RT[o.iid]);}))return false;if(P.work.items[iid].ext||!shell.n)return true;shellTest(r);return !r.sHit&&!r.sOut;}
function placeAtHome(iid){
  var it=P.work.items[iid],p=INST_BY[iid].part;it.on=true;it.q=[0,0,0,1];it.why=null;
  var h=halfExtents(psize(p),it.q),x,z,y0,y1;
  if(shell.n){x=(shell.box.min.x+shell.box.max.x)/2;z=(shell.box.min.z+shell.box.max.z)/2;y0=shell.box.min.y;y1=shell.box.max.y;}else{x=checks.ref[0];z=checks.ref[1];y0=0;y1=3000;}
  var found=false;for(var y=Math.ceil((y0+h[1])/5)*5;y<=y1;y+=5){it.p=[x,y,z];if(freeAt(iid)){found=true;break;}}
  if(!found){it.p=[x,Math.round(y0+h[1]),z];syncItem(iid);}
}
function removeItem(iid){var it=P.work.items[iid];it.on=false;it.lock=false;if(selected===iid)selected=null;syncItem(iid);commit();}
function rotateSel(axis){if(!selected)return;var it=P.work.items[selected];if(!it.on||it.lock)return;
  var q=new THREE.Quaternion(it.q[0],it.q[1],it.q[2],it.q[3]),r=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(axis===0?1:0,axis===1?1:0,axis===2?1:0),PI/2);
  q.premultiply(r);it.q=[q.x,q.y,q.z,q.w].map(function(n){return Math.round(n*1e6)/1e6;});it.why=null;syncItem(selected);resnapOwn(selected);commit();}
/* after turning a part, its mechanical mounts put it back on its point (turning never breaks a mount) */
function resnapOwn(iid){var p=INST_BY[iid]&&INST_BY[iid].part;if(!p)return;var rs=(p.rules||[]).filter(function(rl){var d=ruleDef(rl.r);return d&&d.base==='link'&&MOUNT[rl.m];});P.parts.forEach(function(o){(o.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(d&&d.base==='link'&&MOUNT[rl.m]&&linkCands(rl).some(function(c){return c.inst&&c.inst.part===p;}))rs.push(rl);});});
  if(!rs.length)return;runChecks();var tt=toast,cm=commit;toast=function(){};commit=function(){};try{snapAll(rs);}finally{toast=tt;commit=cm;}}
var ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),drag=null,downAt=null,tmpHit=new THREE.Vector3();
function setRay(e){var r=canvas.getBoundingClientRect();ndc.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ndc,camera);}
function pick(e){setRay(e);var objs=[];INST.forEach(function(i){if(P.work.items[i.iid].on){var r=RT[i.iid];objs.push(r.detail.visible?r.detail:r.block);}});
  var hits=ray.intersectObjects(objs,true);for(var k=0;k<hits.length;k++){if(!hits[k].object.isMesh)continue;var o=hits[k].object;while(o&&o.parent!==partsGroup)o=o.parent;if(!o)continue;
    for(var id in RT)if(RT[id].root===o)return {iid:id,point:hits[k].point.clone()};}return null;}
function dominant(v){var a=[Math.abs(v.x),Math.abs(v.y),Math.abs(v.z)];return a.indexOf(Math.max.apply(null,a));}
function startDrag(iid,e,point){
  var dir=camera.getWorldDirection(new THREE.Vector3()),n,free;
  if(e.shiftKey){var hdir=new THREE.Vector3(dir.x,0,dir.z);if(hdir.lengthSq()<1e-6)hdir.set(0,0,1);n=dominant(hdir);free=[1];}
  else{n=dominant(dir);free=[0,1,2].filter(function(i){return i!==n;});}
  var nv=new THREE.Vector3(n===0?1:0,n===1?1:0,n===2?1:0);
  drag={iid:iid,plane:new THREE.Plane().setFromNormalAndCoplanarPoint(nv,point),grab:point.clone(),start:P.work.items[iid].p.slice(),free:free,moved:false,d:[0,0,0],warned:false};
  drag.group=followers(iid).map(function(g){return {iid:g,s:P.work.items[g].p.slice()};});drag.set=drag.group.map(function(g){return g.iid;});drag.v=groupViol(drag.set);
  controls.enabled=false;canvas.setPointerCapture&&canvas.setPointerCapture(e.pointerId);
}
/* parts fixed onto the dragged one (their rule points at it: touching, above, below, same axis) move with it; the part that owns such a rule is held instead */
/* move a part so a failing connection is met: the part that owns the rule moves (with what is fixed onto it); if it is locked, the target moves */
function snapDelta(l){var ra=RT[l.from],rb=l.to?RT[l.to]:{min:l.B0,max:l.B0},m=l.mode,D=l.max,A=l.A0,B=l.B0,d=[0,0,0],a;
  if(m==='cable'||m==='rigid'||m==='via'){var T=l.path.length>2?l.path[1]:B,v=[T[0]-A[0],T[1]-A[1],T[2]-A[2]],n=Math.hypot(v[0],v[1],v[2]),mv=Math.min(n,(l.len-D)+1);if(n<1e-6||mv<=0)return null;return v.map(function(x){return x/n*mv;});}
  if(m==='at'||(m==='touch'&&l.ports))return [B[0]-A[0],B[1]-A[1],B[2]-A[2]];
  if(m==='axis'){var df=[0,1,2].sort(function(x,y){return Math.abs(B[x]-A[x])-Math.abs(B[y]-A[y]);});d[df[0]]=B[df[0]]-A[df[0]];d[df[1]]=B[df[1]]-A[df[1]];return d;}
  if(m==='inside'){for(a=0;a<3;a++){var lo=rb.min[a]+D,hi=rb.max[a]-D;if(ra.max[a]-ra.min[a]>hi-lo)d[a]=(lo+hi)/2-(ra.min[a]+ra.max[a])/2;else if(ra.min[a]<lo)d[a]=lo-ra.min[a];else if(ra.max[a]>hi)d[a]=hi-ra.max[a];}return d;}
  function ov(a){return ra.min[a]<rb.max[a]-0.5&&ra.max[a]>rb.min[a]+0.5;}
  function centre(a){return (rb.min[a]+rb.max[a])/2-(ra.min[a]+ra.max[a])/2;}
  if(m==='above'||m==='below'){d[1]=m==='above'?rb.max[1]-ra.min[1]:rb.min[1]-ra.max[1];if(!(ov(0)&&ov(2))){d[0]=centre(0);d[2]=centre(2);}return d;}
  var axs=m==='beside'?[0,2]:[0,1,2];if(m==='beside'&&!ov(1))d[1]=centre(1);
  axs.forEach(function(a){if(rb.min[a]>ra.max[a])d[a]=rb.min[a]-ra.max[a];else if(ra.min[a]>rb.max[a])d[a]=rb.max[a]-ra.min[a];});return d;}
function snapLink(l){if(!l||l.missing||l.ok||l.why==='blocked'||!MOUNT[l.mode])return false;var d=snapDelta(l);if(!d||Math.hypot(d[0],d[1],d[2])<0.01)return false;
  var mover=l.from,sg=1;if(P.work.items[l.from].lock){if(!l.to||P.work.items[l.to].lock)return false;mover=l.to;sg=-1;}
  var keep=ui.enforce;ui.enforce=true;var grp=followers(mover);ui.enforce=keep;if(sg<0&&grp.indexOf(l.from)>=0)return false;
  grp.forEach(function(g){var it=P.work.items[g];it.p=[0,1,2].map(function(a){return Math.round((it.p[a]+sg*d[a])*100)/100;});it.why=null;syncItem(g);});return true;}
function linkKey(l){return l.from+'|'+(l.from&&INST_BY[l.from]?(INST_BY[l.from].part.rules||[]).indexOf(l.rl):0);}
function snapAll(only){var n=0,done={};for(var pass=0;pass<4;pass++){var moved=false;allLinks().forEach(function(l){if(only&&only.indexOf(l.rl)<0)return;var key=linkKey(l);if(l.ok||l.missing)return;if(snapLink(l)){moved=true;done[key]=1;}});if(!moved)break;}
  runChecks();n=Object.keys(done).length;var left=checks.links.filter(function(l){return !l.ok&&!l.missing&&(!only||only.indexOf(l.rl)>=0);}).length;commit();toast(n?t('tSnap',n,left):t('tSnapNone'));return n;}
/* parts that take part in a connection, as owner or as target (frame and points are the model, not parts) */
function anyLinks(){return P.parts.some(function(p){return (p.rules||[]).some(function(r){var d=ruleDef(r.r);return d&&d.base==='link'&&nk(r.t);});});}
function linkedSet(){var set={};P.parts.forEach(function(p){(p.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(!d||d.base!=='link')return;var C=linkCands(rl);if(!C.length)return;set[p.id]=1;C.forEach(function(c){if(c.inst&&c.inst.part!==p)set[c.inst.part.id]=1;});});});return set;}
/* "connected only": show every connected part (placing and snapping the new ones), hide the rest; locked parts stay as they are */
function autoShow(quiet){if(P)normAll();if(!ui.onlyLinked||!P||!anyLinks())return;var L=linkedSet(),I=P.work.items,added=[],hid=0;
  INST.forEach(function(i){var it=I[i.iid];if(it.lock)return;if(L[i.part.id]&&!it.on)added.push(i);else if(!L[i.part.id]&&it.on){it.on=false;it.why=null;syncItem(i.iid);hid++;}});
  if(!added.length&&!hid)return;
  /* targets first, so the parts that plug into them can snap onto something already placed */
  function outN(i){return (i.part.rules||[]).filter(function(r){var d=ruleDef(r.r);return d&&d.base==='link';}).length;}
  added.sort(function(a,b){return outN(a)-outN(b);}).forEach(function(i){placeAtHome(i.iid);});
  var ids={};added.forEach(function(i){ids[i.part.id]=1;});var only=[];P.parts.forEach(function(p){(p.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(!d||d.base!=='link')return;if(ids[p.id]||linkCands(rl).some(function(c){return c.inst&&ids[c.inst.part.id];}))only.push(rl);});});
  runChecks();var tt=toast;toast=function(){};try{if(only.length)snapAll(only);else commit();}finally{toast=tt;}
  if(!quiet)toast(t('tShown',added.length,hid));}
function snapMounts(){if(!P)return;var only=[];P.parts.forEach(function(p){(p.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(d&&d.base==='link'&&MOUNT[rl.m])only.push(rl);});});
  if(!only.length||!checks.links.some(function(l){return only.indexOf(l.rl)>=0&&!l.ok&&!l.missing;}))return;var tt=toast;toast=function(){};try{snapAll(only);}finally{toast=tt;}}
function followers(iid){var out=[iid],seen={};seen[iid]=1;if(!ui.enforce)return out;var links=allLinks();
  for(var h=0;h<out.length;h++){var cur=out[h];links.forEach(function(l){if(!FOLLOW[l.mode]||!l.to)return;var o=l.to===cur?l.from:null;if(o&&!seen[o]&&!P.work.items[o].lock){seen[o]=1;out.push(o);}});}return out;}
function applyDelta(d){drag.group.forEach(function(g){P.work.items[g.iid].p=[Math.round((g.s[0]+d[0])*100)/100,Math.round((g.s[1]+d[1])*100)/100,Math.round((g.s[2]+d[2])*100)/100];syncItem(g.iid);});}
/* how far the connections that touch these parts are from being met (0 = all met) */
function groupViol(set){var v=0;onList().forEach(function(i){(i.part.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(!d||d.base!=='link')return;var own=set.indexOf(i.iid)>=0;
  if(!own&&!(nk(rl.t)&&set.some(function(x){var pp=INST_BY[x].part,k=nk(rl.t);return k===nk(pp.id)||k===nk(pp.name)||k===nk(pp.cat);})))return;var l=linkOf(i,rl);if(!l.missing&&!l.ok)v+=l.exc||0;});});return v;}
function enforceOk(iid,fn){if(!ui.enforce)return fn(),true;var set=[iid],it=P.work.items[iid],keepP=it.p.slice(),keepQ=it.q.slice(),v0=groupViol(set);fn();syncItem(iid);if(groupViol(set)>v0+0.01){it.p=keepP;it.q=keepQ;syncItem(iid);toast(t('tHeld'));return false;}return true;}
function moveDrag(e){
  setRay(e);if(!ray.ray.intersectPlane(drag.plane,tmpHit))return;
  var it=P.work.items[drag.iid],d=[tmpHit.x-drag.grab.x,tmpHit.y-drag.grab.y,tmpHit.z-drag.grab.z],step=ui.grid?5:0.5,p=drag.start.slice();
  drag.free.forEach(function(a){p[a]=Math.round((drag.start[a]+d[a])/step)*step;});
  if(ui.magnet&&!e.altKey){var h=halfExtents(psize(INST_BY[drag.iid].part),it.q);
    drag.free.forEach(function(a){var mn=p[a]-h[a],mx=p[a]+h[a],best=7,u=(a+1)%3,v=(a+2)%3;
      function test(c){[c-mn,c-mx].forEach(function(dl){if(Math.abs(dl)<Math.abs(best))best=dl;});}
      onList().forEach(function(o){if(o.iid===drag.iid)return;var q=RT[o.iid],g=40;if(q.min[u]>p[u]+h[u]+g||q.max[u]<p[u]-h[u]-g||q.min[v]>p[v]+h[v]+g||q.max[v]<p[v]-h[v]-g)return;test(q.min[a]);test(q.max[a]);});
      if(shell.n){var cc=crossings(p,a);cc.forEach(test);}
      if(Math.abs(best)<7)p[a]+=best;});}
  var nd=[p[0]-drag.start[0],p[1]-drag.start[1],p[2]-drag.start[2]];if(nd[0]===drag.d[0]&&nd[1]===drag.d[1]&&nd[2]===drag.d[2])return;
  applyDelta(nd);
  if(ui.enforce&&!e.altKey){var v=groupViol(drag.set);
    if(v>drag.v+0.01){var lo=drag.d,hi=nd;for(var k=0;k<12;k++){var mid=[(lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2];applyDelta(mid);if(groupViol(drag.set)<=drag.v+0.01)lo=mid;else hi=mid;}
      nd=lo.map(function(n){return Math.round(n*100)/100;});applyDelta(nd);v=groupViol(drag.set);if(!drag.warned){drag.warned=true;toast(t('tHeld'));}}
    drag.v=Math.min(drag.v,v);}
  drag.d=nd;drag.moved=true;runChecks();renderStatus();refreshPos();requestRender();
}
canvas.addEventListener('pointerdown',function(e){if(e.button!==0)return;if(pickMode){e.stopImmediatePropagation();e.preventDefault();pickPoint(e);return;}downAt={x:e.clientX,y:e.clientY,hit:null};var p=pick(e);
  if(p){downAt.hit=p.iid;e.stopImmediatePropagation();e.preventDefault();if(selected!==p.iid)select(p.iid);if(!P.work.items[p.iid].lock)startDrag(p.iid,e,p.point);else toast(t('tLocked'));}},true);
window.addEventListener('pointermove',function(e){if(drag)moveDrag(e);});
window.addEventListener('pointerup',function(e){
  if(drag){var ch=drag.moved,id=drag.iid;drag=null;controls.enabled=true;if(ch){P.work.items[id].why=null;commit();}return;}
  if(downAt&&!downAt.hit&&e.target===canvas&&Math.hypot(e.clientX-downAt.x,e.clientY-downAt.y)<4&&selected)select(null);downAt=null;});
window.addEventListener('keydown',function(e){var tg=e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
  if(curPage==='meas'&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();if(mzState().length){mzState().pop();touch();mzMarks();mzRender();mzPanel();}return;}
  if((e.ctrlKey||e.metaKey)&&(e.key.toLowerCase()==='z'||e.key.toLowerCase()==='y')){e.preventDefault();var rd=e.shiftKey||e.key.toLowerCase()==='y';if(curPage==='sketch')skUndo(rd?1:-1);else if(rd)redo();else undo();return;}
  if(curPage==='meas'){if(e.key==='Escape'){MZ.pend=null;mzMarks();mzRender();mzHint();}else if((e.key==='Delete'||e.key==='Backspace')&&mzState().length){mzState().pop();touch();mzMarks();mzRender();mzPanel();}return;}
  if(curPage==='sketch'){if(SK.sel&&(e.key==='Delete'||e.key==='Backspace')){delete skState().items[SK.sel];SK.sel=null;skPush();skRender(false);}return;}
  if(e.key==='Escape'){setPick(false);['tableModal','ciModal','fileModal','confirmModal','imgModal','drawer','helpModal','partModal','gEdit','printModal'].forEach(function(id){$('#'+id).hidden=true;});return;}
  if(!selected)return;if(e.key.toLowerCase()==='r')rotateSel(e.shiftKey?0:1);else if(e.key==='Delete'||e.key==='Backspace')removeItem(selected);});

/* ================= connection map (second page) ================= */
var mapRoots={},mapKind='all';
/* edges at part level: one per link rule and resolved target part (a category target gives one edge per part in it) */
function mapEdges(){var E=[],st=new Map();
  (checks.links||[]).forEach(function(l){var s0=st.get(l.rl)||{n:0,bad:0,miss:0,len:0};s0.n++;if(l.missing)s0.miss++;else{if(!l.ok)s0.bad++;s0.len=Math.max(s0.len,l.len);}st.set(l.rl,s0);});
  P.parts.forEach(function(p){(p.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(!d||d.base!=='link')return;var k=nk(rl.t),tg=[];if(!k)return;
    var pt=(P.points||[]).filter(function(q){return !q.part&&(nk(q.id)===k||nk(q.name)===k);})[0];
    if(pt)tg=[{key:'pt:'+pt.id}];else P.parts.forEach(function(q){if(q!==p&&(nk(q.id)===k||nk(q.name)===k||nk(q.cat)===k))tg.push({key:q.id});});
    if(!tg.length)tg=[{key:'?:'+rl.t}];
    tg.forEach(function(x){E.push({a:p.id,b:x.key,kind:rl.k||'data',max:linkMax(rl),rl:rl,part:p,st:st.get(rl)||null});});});});
  return E;}
function nodeName(k){if(k.indexOf('pt:')===0){var q=(P.points||[]).filter(function(x){return 'pt:'+x.id===k;})[0];return '◎ '+(q?q.name:k.slice(3));}if(k.indexOf('?:')===0)return k.slice(2)+' ?';var p=P.parts.filter(function(x){return x.id===k;})[0];return p?p.name+(num(p.qty,1)>1?' ×'+num(p.qty,1):''):k;}
function edgeState(e){if(!e.st||!e.st.n)return 'idle';if(e.st.miss)return 'miss';return e.st.bad?'bad':'ok';}
/* tree per system: breadth-first from the chosen root; edges that close a loop are listed as extra links */
function buildTree(E,root){var adj={};E.forEach(function(e){(adj[e.a]=adj[e.a]||[]).push({to:e.b,e:e,dir:1});(adj[e.b]=adj[e.b]||[]).push({to:e.a,e:e,dir:-1});});
  var seen={},used=new Set(),forest=[];
  function grow(r){seen[r]=1;var node={k:r,kids:[],extra:[]},q=[node];while(q.length){var n=q.shift();(adj[n.k]||[]).forEach(function(x){if(used.has(x.e))return;used.add(x.e);if(seen[x.to]){n.extra.push(x);return;}seen[x.to]=1;var c={k:x.to,kids:[],extra:[],via:x};n.kids.push(c);q.push(c);});}return node;}
  if(root&&adj[root])forest.push(grow(root));
  Object.keys(adj).sort(function(a,b){return adj[b].length-adj[a].length;}).forEach(function(k){if(!seen[k])forest.push(grow(k));});return forest;}
function autoRoot(E){var deg={},inn={};E.forEach(function(e){deg[e.a]=(deg[e.a]||0)+1;deg[e.b]=(deg[e.b]||0)+1;inn[e.b]=(inn[e.b]||0)+1;});
  var ks=Object.keys(deg);if(!ks.length)return null;var mx=Math.max.apply(null,ks.map(function(k){return deg[k];}));
  if(mx<=2){var src=ks.filter(function(k){return !inn[k];});if(src.length)return src[0];}
  return ks.filter(function(k){return deg[k]===mx;})[0];}
function renderMap(){
  var box=$('#mapBody');if(!box||$('#mapView').hidden)return;box.textContent='';var E=mapEdges();
  setSeg('segMapKind',mapKind);
  var kinds=KINDS.filter(function(k){return E.some(function(e){return e.kind===k;});});
  if(!E.length)box.appendChild(el('p','fine',t('linkNone')));
  kinds.forEach(function(k){if(mapKind!=='all'&&mapKind!==k)return;var Ek=E.filter(function(e){return e.kind===k;});
    var sec=el('section','msys'),hd=el('div','head'),h=el('h3','',t('k_'+k)),sw=el('span','ksw');sw.style.background=KCOL[k];h.prepend(sw);hd.appendChild(h);
    var nb=Ek.filter(function(e){var s=edgeState(e);return s==='bad'||s==='miss';}).length;hd.appendChild(el('span','fine',Ek.length+' '+t('mapLinks')+(nb?' · '+nb+' '+t('mapBad'):'')));
    var nodes={};Ek.forEach(function(e){nodes[e.a]=1;nodes[e.b]=1;});var root=mapRoots[k]&&nodes[mapRoots[k]]?mapRoots[k]:autoRoot(Ek);
    var lr=el('label','f rootsel');lr.appendChild(el('span','',t('mapRoot')));var rs=el('select');rs.id='mroot_'+k;Object.keys(nodes).forEach(function(n){var o=el('option','',nodeName(n));o.value=n;rs.appendChild(o);});rs.value=root;rs.onchange=function(){mapRoots[k]=rs.value;renderMap();};lr.appendChild(rs);hd.appendChild(lr);
    sec.appendChild(hd);
    buildTree(Ek,root).forEach(function(n){var ul=el('ul','tree');ul.appendChild(treeLi(n));sec.appendChild(ul);});
    box.appendChild(sec);});
  var linked={};E.forEach(function(e){linked[e.a]=1;linked[e.b]=1;});var lone=P.parts.filter(function(p){return !linked[p.id];});
  if(lone.length&&mapKind==='all'){var s2=el('section','msys');s2.appendChild(el('h3','',t('mapLone')));var w=el('div');lone.forEach(function(p){w.appendChild(el('span','pill',p.name));});s2.appendChild(w);box.appendChild(s2);}
  renderMapForm();
}
function treeLi(n){var li=el('li'),row=el('div','mnode'+(selected&&INST_BY[selected]&&INST_BY[selected].part.id===n.k?' sel':''));
  var nm=el('button','mname',nodeName(n.k));nm.type='button';nm.onclick=function(){var p=P.parts.filter(function(x){return x.id===n.k;})[0];if(!p)return;var i=INST.filter(function(x){return x.part===p;})[0];if(i)select(i.iid);};row.appendChild(nm);
  if(n.via){var e=n.via.e,s=edgeState(e),tag=el('span','medge '+s);tag.dir='ltr';var mm=e.rl.m||'cable',rel=mm==='cable'?'':(mm==='above'||mm==='below')?((mm==='above')===(n.via.dir<0)?t('m_above'):t('m_below')):t('m_'+mm)+(mm==='via'&&e.rl.w?' '+portName(e.rl.w):'');
    var ports=[e.rl.pa?portName(e.rl.pa):'',e.rl.pb?portName(e.rl.pb):''].filter(Boolean).join(' ↔ ');
    tag.removeAttribute('dir');if(rel)tag.appendChild(el('span','',rel+' · '));var nu=el('span','',s==='idle'?'— / '+fmt(linkMax(e.rl))+' mm':s==='miss'?t('notPlaced'):fmt(e.st.len)+' / '+fmt(linkMax(e.rl))+' mm');nu.dir='ltr';tag.appendChild(nu);if(ports){var pp=el('span','',' · '+ports);pp.dir='ltr';tag.appendChild(pp);}row.appendChild(tag);
    var rm=btn('small danger mdel','✕',function(){e.part.rules=(e.part.rules||[]).filter(function(r){return r!==e.rl;});rulesChanged(true);});rm.title=t('mapDel');rm.setAttribute('aria-label',t('mapDel'));row.appendChild(rm);}
  li.appendChild(row);
  n.extra.forEach(function(x){li.appendChild(el('div','mextra','↺ '+t('mapAlso')+nodeName(x.to)+' · '+fmt(x.e.max)+' mm'));});
  if(n.kids.length){var ul=el('ul');n.kids.forEach(function(c){ul.appendChild(treeLi(c));});li.appendChild(ul);}return li;}
function renderMapForm(){var a=$('#mfFrom'),b=$('#mfTo'),kk=$('#mfKind');
  [a,b].forEach(function(s,ix){var keep=s.value;s.textContent='';P.parts.forEach(function(p){var o=el('option','',p.name);o.value=p.id;s.appendChild(o);});if(ix===1)(P.points||[]).filter(function(q){return !q.part;}).forEach(function(q){var o=el('option','','◎ '+q.name);o.value=q.id;s.appendChild(o);});if(keep)s.value=keep;});
  if(!kk.children.length||kk.dataset.l!==lang){kk.textContent='';kk.dataset.l=lang;KINDS.forEach(function(k){var o=el('option','',t('k_'+k));o.value=k;kk.appendChild(o);});}
  var mo=$('#mfMode'),mk=mo.value;mo.textContent='';modeOpts(kk.value||'data').forEach(function(k){var o=el('option','',t('m_'+k));o.value=k;mo.appendChild(o);});if(mk)mo.value=mk;if(mo.value!==mk)mo.selectedIndex=0;
  var wv=$('#mfWay'),wk=wv.value;wv.textContent='';var w0=el('option','','—');w0.value='';wv.appendChild(w0);(P.points||[]).forEach(function(q){var pp=q.part?P.parts.filter(function(x){return x.id===q.part;})[0]:null;var o=el('option','',(pp?pp.name+' · ':'◎ ')+q.name);o.value=q.id;wv.appendChild(o);});wv.value=wk;if(wv.value!==wk)wv.value='';$('#mfWayL').hidden=$('#mfMode').value!=='via';
  [['#mfPa',a.value],['#mfPb',b.value]].forEach(function(x){var ps=$(x[0]),keep=ps.value;ps.textContent='';var o0=el('option','',t('centre'));o0.value='';ps.appendChild(o0);(x[1]&&x[1]===framePartId()?activePoints():portsOf(x[1])).forEach(function(q){var o=el('option','',q.name);o.value=q.id;ps.appendChild(o);});ps.value=keep;if(ps.value!==keep)ps.value='';});}
/* ================= import connections from a wiring sheet: each node of the sheet is matched to a part by its name and model; a node with no part is skipped and its neighbours are joined through it ================= */
var CI={rows:[],nodes:[],map:{}};
function ciTok(s){var a=String(s||'').toLowerCase().split(/[^0-9a-z֐-׿]+/).filter(function(x){return x.length>(/[֐-׿]/.test(x)?2:1);}),o={};
  a.forEach(function(x,i){o[x]=1;if(i&&/^[a-z0-9]+$/.test(x)&&/^[a-z0-9]+$/.test(a[i-1]))o[a[i-1]+x]=1;});return o;}
/* Latin or number tokens (model names) count double; Hebrew words and bare units such as 12v or 5a count once */
function ciScore(A,B){var s=0;for(var k in A)if(B[k])s+=/[֐-׿]/.test(k)||/^[0-9.]+(v|a|w|kw|mm)?$/.test(k)?1:2;return s;}
function ciParse(rows){rows=rows.filter(function(r){return r.some(function(c){return String(c).trim()!=='';});});if(rows.length<2)return false;
  var H=rows[0].map(function(h){return String(h).toLowerCase().trim().replace(/[\s\-]+/g,'_');}),ix=function(){for(var i=0;i<arguments.length;i++){var j=H.indexOf(arguments[i]);if(j>=0)return j;}return -1;};
  var c={mx:ix('max_mm','max','אורך'),fi:ix('from_id','from'),fn:ix('from_name'),fs:ix('from_sub'),fo:ix('from_note'),ti:ix('to_id','to'),tn:ix('to_name'),ts:ix('to_sub'),to:ix('to_note'),k:ix('kind','סוג'),ty:ix('type'),lb:ix('label','voltage','מתח'),a:ix('amps','current','a','זרם')};
  if(c.fi<0||c.ti<0)return false;var g=function(r,j){return j<0?'':String(r[j]===undefined?'':r[j]).trim();},nodes={},out=[];
  rows.slice(1).forEach(function(r){var a=g(r,c.fi),b=g(r,c.ti);if(!a||!b||a===b||a.charAt(0)==='#'||b.charAt(0)==='#')return;
    [[a,c.fn,c.fs,c.fo],[b,c.tn,c.ts,c.to]].forEach(function(x){if(!nodes[x[0]])nodes[x[0]]={id:x[0],name:g(r,x[1])||x[0],sub:g(r,x[2]),note:g(r,x[3])};});
    var ty=g(r,c.ty),lb=g(r,c.lb),k=LKIND(g(r,c.k)||(/eth|can|pwm|gpio/i.test(ty)?'data':'power'));out.push({a:a,b:b,k:k,v:lb||ty,amp:num(g(r,c.a),0),mx:num(g(r,c.mx),0)});});
  CI.rows=out;CI.nodes=Object.keys(nodes).map(function(k){return nodes[k];});return out.length>0;}
function ciAuto(){var PT=P.parts.map(function(p){return {p:p,t:ciTok([p.id,p.name,p.model,p.notes].join(' '))};}),S=[];
  CI.nodes.forEach(function(n){var nt=ciTok([n.id,n.name,n.sub,n.note].join(' '));PT.forEach(function(x){var s=nk(x.p.id)===nk(n.id)?1000:ciScore(nt,x.t);if(s>=3)S.push([s,n.id,x.p.id]);});});
  S.sort(function(a,b){return b[0]-a[0];});var usedN={},usedP={};CI.map={};S.forEach(function(s){if(usedN[s[1]]||usedP[s[2]])return;usedN[s[1]]=usedP[s[2]]=1;CI.map[s[1]]=s[2];});}
/* links between matched parts; a run through skipped nodes keeps the voltage and current of its last leg (the one that reaches the part) */
function ciLinks(){var out=[],seen={};
  CI.nodes.forEach(function(n){var pa=CI.map[n.id];if(!pa)return;
    (function walk(id,k,vis){CI.rows.forEach(function(r){if(r.a!==id||(k&&r.k!==k))return;var pb=CI.map[r.b];
      if(pb){if(pb===pa)return;var key=[pa,pb].sort().join('|')+'|'+r.k;if(seen[key])return;seen[key]=1;out.push({a:pa,b:pb,k:r.k,v:r.v,amp:r.amp,mx:r.mx});}
      else if(!vis[r.b]){vis[r.b]=1;walk(r.b,r.k,vis);}});})(n.id,null,{});});
  return out;}
function ciHas(pa,pb,k){var A=P.parts.filter(function(p){return p.id===pa;})[0],B=P.parts.filter(function(p){return p.id===pb;})[0];
  function on(p,t){return p&&(p.rules||[]).some(function(r){var d=ruleDef(r.r);return d&&d.base==='link'&&nk(r.t)===nk(t)&&(r.k||'data')===k;});}return on(A,pb)||on(B,pa);}
/* the project's connections as an Excel sheet in the import columns: fill it in outside and bring it back with "Import connections" */
function connBlob(){var h=['from_id','from_name','to_id','to_name','kind','type','label','amps','max_mm','notes'],rows=[h];
  function partOf(tg){var k=nk(tg);return P.parts.filter(function(x){return nk(x.id)===k||nk(x.name)===k;})[0]||null;}
  P.parts.forEach(function(p){(p.rules||[]).forEach(function(r){var d=ruleDef(r.r);if(!d||d.base!=='link'||(r.k||'data')==='mech')return;var q=partOf(r.t);rows.push([p.id,p.name,q?q.id:r.t,q?q.name:r.t,r.k||'data','',r.v||'',r.a||'',r.d!==undefined?r.d:'','']);});});
  if(rows.length===1){var a=P.parts[0],b=P.parts[1]||P.parts[0];rows.push(['# '+(a?a.id:'part_a'),a?a.name:'',b?b.id:'part_b',b?b.name:'','power','','12V',2,500,t('ciTplEx')]);}
  var ws=XLSX.utils.aoa_to_sheet(rows);ws['!cols']=h.map(function(k){return {wch:/name|notes/.test(k)?28:/id/.test(k)?24:10};});
  var pr=[['id','name','model','category']].concat(P.parts.map(function(p){return [p.id,p.name,p.model||'',p.cat||''];})),ws2=XLSX.utils.aoa_to_sheet(pr);ws2['!cols']=[{wch:26},{wch:30},{wch:30},{wch:16}];
  var hp=[[t('ciHelpCol'),t('ciHelpWhat')]].concat([['from_id / to_id',t('ciH1')],['from_name / to_name',t('ciH2')],['kind',t('ciH3')],['type',t('ciH4')],['label',t('ciH5')],['amps',t('ciH6')],['max_mm',t('ciH7')],['#',t('ciH8')]]),ws3=XLSX.utils.aoa_to_sheet(hp);ws3['!cols']=[{wch:22},{wch:90}];
  var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'connections');XLSX.utils.book_append_sheet(wb,ws2,'parts');XLSX.utils.book_append_sheet(wb,ws3,'help');if(lang==='he')wb.Workbook={Views:[{RTL:true}]};
  return new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});}
function ciOpen(){$('#ciStep2').hidden=true;$('#ciGo').disabled=true;$('#ciModal').hidden=false;}
function ciRead(rows){if(!ciParse(rows)){toast(t('ciBad'));return;}ciAuto();ciRender();}
function ciRender(){var g=$('#ciGrid');g.textContent='';var hr=el('tr');[t('ciNode'),t('ciPart')].forEach(function(h){hr.appendChild(el('th','',h));});g.appendChild(hr);
  CI.nodes.forEach(function(n){var tr=el('tr'),td=el('td');td.appendChild(el('b','',n.name));if(n.sub){var sm=el('div','fine',n.sub);sm.dir='auto';td.appendChild(sm);}tr.appendChild(td);
    var s=el('select'),o0=el('option','',t('ciSkip'));o0.value='';s.appendChild(o0);P.parts.forEach(function(p){var o=el('option','',p.name+(p.model?' · '+p.model:''));o.value=p.id;s.appendChild(o);});s.value=CI.map[n.id]||'';
    s.onchange=function(){if(s.value)Object.keys(CI.map).forEach(function(k){if(k!==n.id&&CI.map[k]===s.value)delete CI.map[k];});if(s.value)CI.map[n.id]=s.value;else delete CI.map[n.id];ciRender();};
    var tc=el('td');tc.appendChild(s);tr.appendChild(tc);if(!CI.map[n.id])tr.className='ciskip';g.appendChild(tr);});
  var L=ciLinks(),nw=L.filter(function(x){return !ciHas(x.a,x.b,x.k);}).length,mt=Object.keys(CI.map).length;
  $('#ciSum').textContent=t('ciSum').replace('{m}',mt).replace('{n}',CI.nodes.length).replace('{l}',nw).replace('{d}',L.length-nw);$('#ciStep2').hidden=false;$('#ciGo').disabled=!nw;}
function ciApply(){var L=ciLinks(),mx=num($('#ciMax').value,1000),n=0,byId={};P.parts.forEach(function(p){byId[p.id]=p;});
  L.forEach(function(x){if(ciHas(x.a,x.b,x.k))return;var A=byId[x.a],B=byId[x.b];if(!A||!B)return;
    /* the rule sits on the part with several copies, so each copy gets its own cable */
    var own=A,tg=B;if(unitCount(B)>1&&unitCount(A)<2){own=B;tg=A;}
    var nr={r:'link',t:tg.id,k:x.k};normLink(nr);if(x.k!=='mech')nr.d=x.mx>0?x.mx:mx;if(x.v)nr.v=x.v;if(x.amp>0)nr.a=x.amp;own.rules=own.rules||[];own.rules.push(nr);n++;});
  $('#ciModal').hidden=true;rulesChanged(true);renderMap();toast(t('ciDone',n));}
var mapPickFor=null;
function mapPick(side){mapPickFor=side;showPage('3d');setPick(true);toast(t('tPortPick'));}
function addMapLink(){var a=$('#mfFrom').value,b=$('#mfTo').value,p=P.parts.filter(function(x){return x.id===a;})[0];if(!p||!b||a===b){toast(t('mapPick'));return;}
  var m=$('#mfMode').value,nr={r:'link',t:b,k:$('#mfKind').value};normLink(nr);if(m!=='cable')nr.m=m;var mx=$('#mfMax').value;if(mx!=='')nr.d=num(mx,300);if(m==='via'){if(!$('#mfWay').value){toast(t('tWay'));return;}nr.w=$('#mfWay').value;}if($('#mfPa').value)nr.pa=$('#mfPa').value;if($('#mfPb').value)nr.pb=$('#mfPb').value;p.rules=p.rules||[];p.rules.push(nr);rulesChanged(true);toast(t('mapAdded'));if(checks.links.some(function(l){return l.rl===nr&&!l.ok&&!l.missing;}))snapAll([nr]);}
/* ================= connection graph (third page): node cards with a socket per connection type, wires dragged between them ================= */
var G={s:1,tx:40,ty:40,drag:null,edges:[],sel:null};
function gState(){P.graph=P.graph||{pos:{},exp:{}};P.graph.pos=P.graph.pos||{};P.graph.exp=P.graph.exp||{};return P.graph;}
function gPartOf(key){var id=String(key).split('#')[0];return P.parts.filter(function(p){return p.id===id;})[0]||null;}
function gHasModel(){return !!(shell.n||framePart()||activePoints().length);}
function gNodes(){var g=gState(),fid=framePartId(),out=[];P.parts.forEach(function(p){if(p.id===fid)return;var n=unitCount(p);if(n>1&&g.exp[p.id]){for(var i=1;i<=n;i++)out.push({key:p.id+'#'+i,part:p,unit:i,label:p.name+' '+i});}else out.push({key:p.id,part:p,unit:0,label:p.name+(n>1?' ×'+n:'')});});
  if(gHasModel()){var fp=framePart(),S=curShell();out.push({key:'model',model:true,label:fp?fp.name:S?S.name:t('points')});}return out;}
/* node key that shows a link candidate */
function gKeyOfCand(c){if(c.pt&&!c.pt.part)return {key:'model',row:'pt:'+c.pt.id};if(c.frame&&!c.pt)return {key:'model',row:'centre'};if(c.inst){var g=gState();return {key:g.exp[c.inst.part.id]&&unitCount(c.inst.part)>1?c.inst.iid:c.inst.part.id,row:null};}return null;}
function gEdges(){var E=[],g=gState(),fid=framePartId();
  P.parts.forEach(function(p){if(p.id===fid)return;(p.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(!d||d.base!=='link')return;var C=linkCands(rl),n=unitCount(p),exp=n>1&&g.exp[p.id],seen={};
    var units=exp?INST.filter(function(i){return i.part===p;}):[INST.filter(function(i){return i.part===p;})[0]];
    units.forEach(function(inst){if(!inst)return;var lks=checks.links.filter(function(l){return l.rl===rl&&(!exp||l.from===inst.iid);});var tg=[];
      if(exp){var ix=pairPick(rl,inst,C);if(ix>=0)tg=[C[ix]];else{var l0=lks[0];if(l0&&!l0.missing){var c0=C.filter(function(c){return c.inst?c.inst.iid===l0.to:c.pt?c.pt.p===l0.B0||c.pt.p===l0.pt:false;})[0];tg=[c0||C[0]];}else tg=C.slice(0,1);}}
      else{var byKey={};C.forEach(function(c){var kk=gKeyOfCand(c);if(kk&&!byKey[kk.key+'|'+kk.row]){byKey[kk.key+'|'+kk.row]=1;tg.push(c);}});}
      tg.forEach(function(c){if(!c)return;var kk=gKeyOfCand(c);if(!kk)return;var src=exp?inst.iid:p.id,id=src+'>'+kk.key+'|'+kk.row+'|'+P.parts.indexOf(p)+'.'+p.rules.indexOf(rl);if(seen[id])return;seen[id]=1;
        var row=kk.row||(rl.pb&&c.inst?'port:'+(portByKey(rl.pb,c.inst.part.id)||{}).id:null);
        var bad=lks.some(function(l){return !l.ok&&!l.missing;}),miss=!lks.length||lks.every(function(l){return l.missing;});
        E.push({from:src,to:kk.key,toRow:row,fromRow:rl.pa?'port:'+(portByKey(rl.pa,p.id)||{}).id:null,kind:rl.k||'data',rl:rl,part:p,st:miss?'miss':bad?'bad':'ok',lks:lks});});});});});
  return E;}
function renderGraph(){var view=$('#graphView');if(!view||view.hidden||!P)return;var w=$('#gWorld');w.textContent='';var g=gState(),nodes=gNodes();
  var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.id='gWires';w.appendChild(svg);
  var need=nodes.some(function(n){return !g.pos[n.key];});if(need)gLayout(nodes,true);
  nodes.forEach(function(n){var d=el('div','gnode'+(n.model?' gmodel':'')+(selected&&INST_BY[selected]&&n.part&&INST_BY[selected].part===n.part?' sel':''));d.dataset.key=n.key;var ps=g.pos[n.key];d.style.left=ps[0]+'px';d.style.top=ps[1]+'px';
    var h=el('div','ghead');var sw=el('span','gsw');sw.style.background=n.model?theme.accent:catColor(n.part.cat);h.appendChild(sw);var nm=el('b','',n.label);nm.dir='auto';h.appendChild(nm);
    if(n.part&&unitCount(n.part)>1){var ex=el('button','gbtn',g.exp[n.part.id]?'⇇':'⇉');ex.type='button';ex.title=t(g.exp[n.part.id]?'gCollapse':'gExpand');ex.onclick=function(e){e.stopPropagation();g.exp[n.part.id]=!g.exp[n.part.id];touch();renderGraph();};h.appendChild(ex);}
    d.appendChild(h);
    if(!n.model)KINDS.forEach(function(k){var r=el('div','grow');r.dataset.row='kind:'+k;var si=el('span','gin');si.dataset.kind=k;si.style.borderColor=KCOL[k];r.appendChild(si);var lb=el('span','glab',t('k_'+k));r.appendChild(lb);var so=el('span','gout');so.dataset.kind=k;so.style.background=KCOL[k];so.title=t('gDragHint');r.appendChild(so);d.appendChild(r);});
    var rows=[];if(n.model){if(framePart())rows.push(['centre',t('gCentre')]);activePoints().forEach(function(q){rows.push(['pt:'+q.id,'◎ '+q.name]);});}else portsOf(n.part.id).forEach(function(q){rows.push(['port:'+q.id,'◉ '+q.name]);});
    rows.forEach(function(x){var r=el('div','grow gport');r.dataset.row=x[0];var si=el('span','gin');r.appendChild(si);var lb=el('span','glab',x[1]);lb.dir='auto';r.appendChild(lb);if(!n.model)r.appendChild(el('span','gnone'));d.appendChild(r);});
    var add=el('button','gadd',n.model?t('gAddPt'):t('gAddPort'));add.type='button';add.onclick=function(e){e.stopPropagation();gPickFor=n.model?'model':n.part.id;showPage('3d');setPick(true);toast(n.model?t('tPick'):t('tPortPick'));};d.appendChild(add);
    if(n.part)d.ondblclick=function(e){if(e.target.closest('.gout,.gbtn,.gadd'))return;openPart(n.part);};
    w.appendChild(d);});
  G.edges=gEdges();gApply();gWires();}
function gApply(){$('#gWorld').style.transform='translate('+G.tx+'px,'+G.ty+'px) scale('+G.s+')';}
function gSock(key,row,kind,side){var n=document.querySelector('#gWorld .gnode[data-key="'+String(key).replace(/"/g,'')+'"]');if(!n)return null;var r=null;
  if(row)r=n.querySelector('.grow[data-row="'+row+'"]');if(!r&&kind)r=n.querySelector('.grow[data-row="kind:'+kind+'"]');var s=r?r.querySelector(side==='out'?'.gout,.gnone':'.gin'):null;var el2=s||n.querySelector('.ghead');
  var wr=$('#gWorld').getBoundingClientRect(),b=el2.getBoundingClientRect();return [(b.left+b.width/2-wr.left)/G.s+(s?0:side==='out'?b.width/2/G.s:-b.width/2/G.s),(b.top+b.height/2-wr.top)/G.s];}
function gPath(a,b){var dx=Math.max(40,Math.abs(b[0]-a[0])*0.5);return 'M'+a[0]+','+a[1]+' C'+(a[0]+dx)+','+a[1]+' '+(b[0]-dx)+','+b[1]+' '+b[0]+','+b[1];}
function gWires(){var svg=$('#gWires');if(!svg)return;while(svg.firstChild)svg.removeChild(svg.firstChild);
  G.edges.forEach(function(e,ix){var a=gSock(e.from,e.fromRow,e.kind,'out'),b=gSock(e.to,e.toRow,e.kind,'in');if(!a||!b)return;
    var hit=document.createElementNS(svg.namespaceURI,'path');hit.setAttribute('d',gPath(a,b));hit.setAttribute('class','ghit');hit.dataset.ix=ix;svg.appendChild(hit);
    var p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',gPath(a,b));p.setAttribute('class','gwire '+e.st+(G.sel===e.rl?' on':''));p.style.stroke=e.st==='bad'?'var(--crit)':KCOL[e.kind]||KCOL.other;svg.appendChild(p);});
  if(G.drag&&G.drag.type==='wire'&&G.drag.cur){var tp=document.createElementNS(svg.namespaceURI,'path');tp.setAttribute('d',gPath(G.drag.a,G.drag.cur));tp.setAttribute('class','gwire temp');tp.style.stroke=KCOL[G.drag.kind];svg.appendChild(tp);}}
/* columns by how far a node is from the end of its chain (parts that others plug into sit to the right, like a material graph) */
function gLayout(nodes,onlyMissing){var g=gState(),E=gEdges(),out={};E.forEach(function(e){(out[e.from]=out[e.from]||[]).push(e.to);});var rk={},stack={};
  function rank(k){if(rk[k]!==undefined)return rk[k];if(stack[k])return 0;stack[k]=1;var r=0;(out[k]||[]).forEach(function(x){if(x!==k)r=Math.max(r,1+rank(x));});stack[k]=0;rk[k]=r;return r;}
  var mx=0;nodes.forEach(function(n){mx=Math.max(mx,rank(n.key));});var col={};
  nodes.forEach(function(n){var r=rank(n.key);(col[r]=col[r]||[]).push(n);});
  Object.keys(col).forEach(function(r){var y=20;col[r].sort(function(a,b){return String(a.part?a.part.cat:'~').localeCompare(String(b.part?b.part.cat:'~'))||a.label.localeCompare(b.label);}).forEach(function(n){var hgt=n.model?40+22*(activePoints().length+(framePart()?1:0)):40+18*KINDS.length+18*portsOf(n.part.id).length+22;
    if(!onlyMissing||!g.pos[n.key])g.pos[n.key]=[(mx-r)*290+20,y];y+=hgt+24;});});}
function gFit(){var ns=document.querySelectorAll('#gWorld .gnode');if(!ns.length)return;var g=gState(),x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;ns.forEach(function(n){var p=g.pos[n.dataset.key];x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]+n.offsetWidth);y1=Math.max(y1,p[1]+n.offsetHeight);});
  var c=$('#gCanvas'),W=c.clientWidth,H=c.clientHeight;G.s=Math.max(0.25,Math.min(1.2,Math.min(W/(x1-x0+60),H/(y1-y0+60))));G.tx=(W-(x1-x0)*G.s)/2-x0*G.s;G.ty=20-y0*G.s;gApply();gWires();}
function gWorldPt(e){var wr=$('#gWorld').getBoundingClientRect();return [(e.clientX-wr.left)/G.s,(e.clientY-wr.top)/G.s];}
function gDown(e){if(e.button!==0)return;var tg=e.target;if(tg.closest&&tg.closest('#gEdit'))return;closeGEdit();
  var so=tg.closest('.gout');if(so){var nd=so.closest('.gnode');e.preventDefault();G.drag={type:'wire',from:nd.dataset.key,kind:so.dataset.kind,a:gSock(nd.dataset.key,null,so.dataset.kind,'out'),cur:gWorldPt(e)};gWires();return;}
  if(tg.closest('.gbtn,.gadd'))return;
  var hd=tg.closest('.gnode');if(hd){e.preventDefault();var p=gState().pos[hd.dataset.key];G.drag={type:'node',key:hd.dataset.key,s:p.slice(),m:[e.clientX,e.clientY],el:hd,moved:false};return;}
  if(tg.classList&&tg.classList.contains('ghit')){var ed=G.edges[+tg.dataset.ix];if(ed)openGEdit(ed,e);return;}
  G.drag={type:'pan',m:[e.clientX,e.clientY],s:[G.tx,G.ty]};}
function gMove(e){var d=G.drag;if(!d)return;
  if(d.type==='pan'){G.tx=d.s[0]+e.clientX-d.m[0];G.ty=d.s[1]+e.clientY-d.m[1];gApply();return;}
  if(d.type==='node'){var dx=(e.clientX-d.m[0])/G.s,dy=(e.clientY-d.m[1])/G.s;if(Math.abs(dx)+Math.abs(dy)>2)d.moved=true;var p=[Math.round(d.s[0]+dx),Math.round(d.s[1]+dy)];gState().pos[d.key]=p;d.el.style.left=p[0]+'px';d.el.style.top=p[1]+'px';gWires();return;}
  if(d.type==='wire'){d.cur=gWorldPt(e);gWires();document.querySelectorAll('.gnode.drop').forEach(function(n){n.classList.remove('drop');});var o=document.elementFromPoint(e.clientX,e.clientY),n2=o&&o.closest&&o.closest('.gnode');if(n2&&n2.dataset.key!==d.from)n2.classList.add('drop');}}
function gUp(e){var d=G.drag;G.drag=null;if(!d)return;document.querySelectorAll('.gnode.drop').forEach(function(n){n.classList.remove('drop');});
  if(d.type==='node'){if(d.moved)touch();return;}
  if(d.type!=='wire')return;var o=document.elementFromPoint(e.clientX,e.clientY),nd=o&&o.closest&&o.closest('.gnode');gWires();if(!nd||nd.dataset.key===d.from){gWires();return;}
  var row=o.closest('.grow');gConnect(d.from,d.kind,nd.dataset.key,row?row.dataset.row:null,e);}
/* make (or reuse) the link rule for a wire dropped from one node's type socket onto another node */
function gConnect(fromKey,kind,toKey,row,ev){var a=gPartOf(fromKey),fu=String(fromKey).indexOf('#')>0?+String(fromKey).split('#')[1]:0,nr={r:'link',k:kind};if(!a)return;
  if(toKey==='model'){var fp=framePart(),q=row&&row.indexOf('pt:')===0?(P.points||[]).filter(function(x){return 'pt:'+x.id===row;})[0]:null;
    /* by name: several points with one name (e.g. six arm tips) pair with the copies; a unique name is just that point */
    if(fp){nr.t=fp.id;if(q)nr.pb=q.name;}else if(q)nr.t=q.name;else{toast(t('gNeedPt'));return;}}
  else{var b=gPartOf(toKey);if(!b)return;if(b===a){toast(t('mapPick'));return;}nr.t=b.id;if(row&&row.indexOf('port:')===0)nr.pb=row.slice(5);}
  a.rules=a.rules||[];var same=a.rules.filter(function(r){return r.r==='link'&&nk(r.t)===nk(nr.t)&&(r.k||'data')===kind&&(r.pb||'')===(nr.pb||'');})[0],rl=same||nr;
  if(!same){if(kind==='mech')nr.m=nr.pb||toKey==='model'?'at':'above';a.rules.push(nr);}
  var tu=String(toKey).indexOf('#')>0?toKey:null,tq=toKey==='model'&&row&&row.indexOf('pt:')===0?row.slice(3):null;
  if(fu&&(tu||tq)){rulesChanged(true);var C=linkCands(rl),ix=C.findIndex(function(c){return tu?c.inst&&c.inst.iid===tu:c.pt&&c.pt.id===tq;});if(ix>=0){var n=unitCount(a);rl.u=(rl.u||[]).slice(0,n);while(rl.u.length<n)rl.u.push(0);
    /* swap: the copy that was on this target takes the one this copy leaves, so two copies don't share a target by accident */
    var eff=function(k){return rl.u[k-1]||(C.length===n?k:0);},was=eff(fu);for(var k=1;k<=n;k++)if(k!==fu&&eff(k)===ix+1&&was)rl.u[k-1]=was;rl.u[fu-1]=ix+1;}}
  rulesChanged(true);toast(same?t('gUpdated'):t('mapAdded'));setTimeout(function(){openGEdit({rl:rl,part:a},ev);},0);}
function closeGEdit(){var b=$('#gEdit');if(b)b.hidden=true;if(G.sel){G.sel=null;gWires();}}
function openGEdit(e,ev){var rl=e.rl,p=e.part,b=$('#gEdit'),bx=$('#gEditBody');G.sel=rl;gWires();bx.textContent='';
  var tgN=(function(){var q=P.parts.filter(function(x){return x.id===rl.t;})[0];if(q)return q.name;var pq=(P.points||[]).filter(function(x){return x.id===rl.t||nk(x.name)===nk(rl.t);})[0];return pq?'◎ '+pq.name:rl.t;})();
  var hd=el('p','',p.name+' → '+tgN);hd.style.cssText='margin:0;font-weight:600;font-size:13px';hd.dir='auto';bx.appendChild(hd);
  function selF(lbl,opts,val,fn){var l=el('label','f');l.appendChild(el('span','',lbl));var s=el('select');opts.forEach(function(o){var op=el('option','',o[1]);op.value=o[0];s.appendChild(op);});s.value=val;s.onchange=function(){fn(s.value);rulesChanged(true);openGEdit(e,null);};l.appendChild(s);bx.appendChild(l);}
  var tOpts=[];P.parts.forEach(function(q){if(q!==p)tOpts.push([q.id,q.name]);});var seenN={};activePoints().forEach(function(q){if(!seenN[q.name]&&!framePart()){seenN[q.name]=1;tOpts.push([q.name,'◎ '+q.name]);}});if(!tOpts.some(function(o){return o[0]===rl.t;}))tOpts.unshift([rl.t,rl.t]);
  selF(t('mapTo'),tOpts,rl.t,function(v){rl.t=v;delete rl.pb;delete rl.u;});
  selF(t('kind'),KINDS.map(function(k){return [k,t('k_'+k)];}),rl.k||'data',function(v){setKind(rl,v);});
  var isM=(rl.k||'data')==='mech';selF(isM?t('mWhere'):t('mCableT'),modeOpts(rl.k,rl.m||'cable').map(function(k){return [k,t('m_'+k)];}),rl.m||'cable',function(v){if(v==='cable')delete rl.m;else rl.m=v;delete rl.d;});
  var l=el('label','f');l.appendChild(el('span','',isM?t('limGap'):t('limLen')));var li=el('input');li.type='number';li.step='any';li.dir='ltr';li.placeholder=String(linkMax({m:rl.m}));li.value=rl.d===undefined?'':rl.d;li.onchange=function(){if(li.value==='')delete rl.d;else rl.d=num(li.value,300);rulesChanged(true);};l.appendChild(li);bx.appendChild(l);
  var pa=portsOf(p.id);if(pa.length)selF(t('gFromPort'),[['',t('centre')]].concat(pa.map(function(q){return [q.id,q.name];})),rl.pa||'',function(v){if(v)rl.pa=v;else delete rl.pa;});
  var tp=P.parts.filter(function(x){return x.id===rl.t;})[0],isF=tp&&tp.id===framePartId(),pb=tp?(isF?activePoints():portsOf(tp.id)):[],po=[],sn={};pb.forEach(function(q){var v=isF?q.name:q.id;if(sn[v])return;sn[v]=1;po.push([v,q.name+(isF&&pb.filter(function(x){return x.name===q.name;}).length>1?' (×'+pb.filter(function(x){return x.name===q.name;}).length+')':'')]);});
  var cur=rl.pb||'';if(cur&&!sn[cur]){var mq=pb.filter(function(q){return q.id===cur||nk(q.name)===nk(cur);})[0];if(mq)cur=isF?mq.name:mq.id;}
  if(po.length)selF(t('gToPort'),[['',isF?t('gCentre'):t('centre')]].concat(po),cur,function(v){if(v)rl.pb=v;else delete rl.pb;delete rl.u;});
  if(rl.m==='via')selF(t('mapWay'),[['','—']].concat((P.points||[]).map(function(q){return [q.id,q.name];})),rl.w||'',function(v){if(v)rl.w=v;else delete rl.w;});
  if(unitCount(p)>1){var C=linkCands(rl);if(C.length>1){var ur=el('div','pmunits');ur.appendChild(el('span','fine',t('units')+':'));
      for(var u=1;u<=unitCount(p);u++)(function(u){var lab=el('label','pmu');lab.appendChild(el('span','',String(u)+' →'));var sl=el('select'),o0=el('option','',t('unitAuto')+' ('+(C.length===unitCount(p)?C[u-1].label:t('nearest'))+')');o0.value='0';sl.appendChild(o0);
        C.forEach(function(c,ix){var o=el('option','',c.label);o.value=String(ix+1);sl.appendChild(o);});sl.value=String(rl.u&&rl.u[u-1]||0);
        sl.onchange=function(){var n=unitCount(p);rl.u=(rl.u||[]).slice(0,n);while(rl.u.length<n)rl.u.push(0);rl.u[u-1]=+sl.value;if(!rl.u.some(function(v){return v>0;}))delete rl.u;rulesChanged(true);openGEdit(e,null);};lab.appendChild(sl);ur.appendChild(lab);})(u);
      bx.appendChild(ur);}bx.appendChild(el('p','fine',t('unitHint')));}
  var lk=checks.links.filter(function(l){return l.rl===rl&&!l.missing;});if(lk.length){var bad=lk.filter(function(l){return !l.ok;}).length,st=el('p','fine',(bad?t('mapBad')+': '+bad+' / '+lk.length:'✓ '+lk.length)+' · '+fmt(lk[0].len)+' / '+fmt(lk[0].max)+' mm');if(bad)st.style.color='var(--crit)';bx.appendChild(st);
    if(bad)bx.appendChild(btn('small',t('snapOne'),function(){snapAll([rl]);openGEdit(e,null);}));}
  var rw=el('div','row');rw.appendChild(btn('small',t('editPart'),function(){closeGEdit();openPart(p);}));rw.appendChild(btn('small danger',t('mapDel'),function(){p.rules.splice(p.rules.indexOf(rl),1);closeGEdit();rulesChanged(true);}));rw.appendChild(btn('small solid',t('done'),closeGEdit));bx.appendChild(rw);
  b.hidden=false;b.dir=lang==='he'?'rtl':'ltr';if(ev){var cr=$('#gCanvas').getBoundingClientRect();b.style.left=Math.min(cr.width-296,Math.max(8,ev.clientX-cr.left+12))+'px';b.style.top=Math.min(cr.height-300,Math.max(8,ev.clientY-cr.top-20))+'px';}}
var gPickFor=null;
function gBind(){var c=$('#gCanvas');c.addEventListener('pointerdown',gDown);window.addEventListener('pointermove',function(e){if(G.drag&&!$('#graphView').hidden)gMove(e);});window.addEventListener('pointerup',function(e){if(G.drag&&!$('#graphView').hidden)gUp(e);});
  c.addEventListener('wheel',function(e){if(e.target.closest&&e.target.closest('#gEdit'))return;e.preventDefault();var r=c.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top,ns=Math.max(0.2,Math.min(2,G.s*(e.deltaY<0?1.1:1/1.1)));G.tx=mx-(mx-G.tx)*ns/G.s;G.ty=my-(my-G.ty)*ns/G.s;G.s=ns;gApply();},{passive:false});
  $('#gWide').onclick=function(){document.body.classList.toggle('gwide');setTimeout(function(){gWires();},50);};$('#gLayout').onclick=function(){gLayout(gNodes(),false);touch();renderGraph();gFit();};$('#gFit').onclick=gFit;
  $('#gExpAll').onclick=function(){var g=gState(),any=P.parts.some(function(p){return unitCount(p)>1&&!g.exp[p.id];});P.parts.forEach(function(p){if(unitCount(p)>1)g.exp[p.id]=any;});touch();renderGraph();};}

var curPage='3d';
function showPage(pg){curPage=pg;var map=pg==='map',gr=pg==='graph',mz=pg==='meas',skp=pg==='sketch';if(!gr)document.body.classList.remove('gwide');if(skp||mz)document.body.classList.add('gwide');$('#mapView').hidden=!map;$('#graphView').hidden=!gr;$('#sketchView').hidden=!skp;$('#measView').hidden=!mz;$('#viewport').hidden=map||gr||skp||mz;document.querySelectorAll('.only3d').forEach(function(e){e.hidden=map||gr||skp||mz;});setSeg('segPage',gr?'map':pg);
  try{var hs=map?'#map':gr?'#graph':skp?'#sketch':mz?'#measure':'';if(location.hash!==hs)history.replaceState(null,'',hs||location.pathname+location.search);}catch(e){}
  if(skp)skOpen();else if(mz)mzOpen();else if(map)renderMap();else if(gr){var first=!$('#gWorld').children.length;renderGraph();if(first)gFit();}else{resize();requestRender();}}
/* ================= views ================= */
function sceneBounds(){var b=new THREE.Box3();if(shell.n)b.copy(shell.box);onList().forEach(function(i){var r=RT[i.iid];b.expandByPoint(new THREE.Vector3(r.min[0],r.min[1],r.min[2]));b.expandByPoint(new THREE.Vector3(r.max[0],r.max[1],r.max[2]));});
  if(b.isEmpty())b.set(new THREE.Vector3(-250,0,-250),new THREE.Vector3(250,400,250));b.min.y=Math.min(b.min.y,0);return b;}
function setOrtho(cam,view,w,h,b,pad){var c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3()),W,H;
  if(view==='front'){W=s.x;H=s.y;cam.position.set(c.x,c.y,c.z+6000);cam.up.set(0,1,0);}else if(view==='side'){W=s.z;H=s.y;cam.position.set(c.x+6000,c.y,c.z);cam.up.set(0,1,0);}else{W=s.x;H=s.z;cam.position.set(c.x,c.y+6000,c.z);cam.up.set(0,0,-1);}
  var k=Math.max((W+pad)/w,(H+pad)/h);cam.left=-w*k/2;cam.right=w*k/2;cam.top=h*k/2;cam.bottom=-h*k/2;cam.near=1;cam.far=20000;cam.zoom=1;cam.lookAt(c);cam.updateProjectionMatrix();return k;}
function setIso(cam,w,h,b){if(cam.isOrthographicCamera){var c0=b.getCenter(new THREE.Vector3()),r0=Math.max(b.getSize(new THREE.Vector3()).length()/2,1),hh=r0*1.05,a=w/h,D=r0*6;if(a<1)hh/=a;
    cam.left=-hh*a;cam.right=hh*a;cam.top=hh;cam.bottom=-hh;cam.near=1;cam.far=D+r0*20;cam.zoom=1;var k=D/Math.sqrt(3);cam.position.set(c0.x+k,c0.y+k,c0.z+k);cam.up.set(0,1,0);cam.lookAt(c0);cam.updateProjectionMatrix();return c0;}
  var c=b.getCenter(new THREE.Vector3()),r=b.getSize(new THREE.Vector3()).length()/2,dist=r/Math.sin(cam.fov*PI/360)*1.05;cam.aspect=w/h;if(cam.aspect<1)dist/=cam.aspect;cam.position.set(c.x+dist*0.55,c.y+dist*0.42,c.z+dist*0.72);cam.up.set(0,1,0);cam.lookAt(c);cam.updateProjectionMatrix();return c;}
function setView(name){
  ui.view=name;var w=vp.clientWidth||800,h=vp.clientHeight||600,b=sceneBounds();
  if(name==='iso'){camera=persp;var c=setIso(persp,w,h,b);controls.object=persp;controls.target.copy(c);controls.enableRotate=true;}
  else{camera=ortho;setOrtho(ortho,name,w,h,b,160);controls.object=ortho;controls.target.copy(b.getCenter(new THREE.Vector3()));controls.enableRotate=false;}
  controls.update();setSeg('segView',name);requestRender();
}
function resize(){var w=vp.clientWidth,h=vp.clientHeight;if(!w||!h)return;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(w,h,false);
  [persp,ortho].forEach(function(oc){var k=(oc.top-oc.bottom)/h;oc.left=-w*k/2;oc.right=w*k/2;oc.updateProjectionMatrix();});requestRender();}
var needsRender=true;function requestRender(){needsRender=true;}
function updateTags(){var w=vp.clientWidth,h=vp.clientHeight;INST.forEach(function(i){var r=RT[i.iid],it=P.work.items[i.iid],show=ui.labels&&it.on;r.tag.hidden=!show;if(!show)return;
  _v.set(it.p[0],r.max[1],it.p[2]).project(camera);r.tag.style.left=((_v.x+1)/2*w)+'px';r.tag.style.top=((1-_v.y)/2*h)+'px';});}
function updatePtags(){var w=vp.clientWidth,h=vp.clientHeight,pts=activePoints();document.querySelectorAll('.ptag').forEach(function(e){var q=pts.filter(function(x){return x.id===e.dataset.pid;})[0];if(!q||!ui.pts){e.hidden=true;return;}e.hidden=false;_v.set(q.p[0],q.p[1],q.p[2]).project(camera);e.style.left=((_v.x+1)/2*w)+'px';e.style.top=((1-_v.y)/2*h)+'px';});}
function loop(){requestAnimationFrame(loop);if(!needsRender)return;needsRender=false;renderer.render(scene,camera);updateTags();updatePtags();updateLtags();}

/* ================= auto-arrange ================= */
function autoArrange(){
  INST.forEach(function(i){syncItem(i.iid);});
  var I=P.work.items,ref=refPoint(),sm=shell.n?shell.mass:0,total=(INST.reduce(function(s,i){return s+pmass(i.part);},0)+sm)||1;
  function hasBase(p,b){return (p.rules||[]).some(function(r){var d=ruleDef(r.r);return d&&d.base===b;});}
  var todo=INST.filter(function(i){return !hasBase(i.part,'ref')&&!I[i.iid].lock;});
  todo.forEach(function(i){I[i.iid].on=false;I[i.iid].why=null;syncItem(i.iid);});
  if(ui.onlyLinked&&anyLinks()){var LS=linkedSet();todo=todo.filter(function(i){return LS[i.part.id];});INST.forEach(function(i){if(!LS[i.part.id]&&!I[i.iid].lock&&I[i.iid].on){I[i.iid].on=false;syncItem(i.iid);}});}
  /* parts with a mechanical mount sit where the mount says: model/point targets first, then the free parts, then parts that sit on other parts */
  function mountRules(p){return (p.rules||[]).filter(function(rl){var d=ruleDef(rl.r);return d&&d.base==='link'&&MOUNT[rl.m]&&linkCands(rl).length;});}
  function onModel(p){return mountRules(p).every(function(rl){return linkCands(rl).every(function(c){return !c.inst;});});}
  var mounted=todo.filter(function(i){return mountRules(i.part).length;}),mA=mounted.filter(function(i){return onModel(i.part);}),mB=mounted.filter(function(i){return !onModel(i.part);}),placedM=0,failedM=0;
  todo=todo.filter(function(i){return mounted.indexOf(i)<0;});
  function mountPlace(list){if(!list.length)return;list.forEach(function(i){placeAtHome(i.iid);});runChecks();var rs=[];list.forEach(function(i){mountRules(i.part).forEach(function(rl){if(rs.indexOf(rl)<0)rs.push(rl);});});
    var tt=toast,cm=commit;toast=function(){};commit=function(){};try{snapAll(rs);}finally{toast=tt;commit=cm;}
    list.forEach(function(i){var it=I[i.iid],ls=checks.links.filter(function(l){return l.from===i.iid&&rs.indexOf(l.rl)>=0;});if(ls.length&&ls.every(function(l){return l.missing;})){it.on=false;failedM++;syncItem(i.iid);return;}
      it.why=t('whyMount')+mountRules(i.part).map(ruleName).join(', ')+'.';placedM++;});}
  mountPlace(mA);
  function rank(i){return hasBase(i.part,'trim')?3:INST.some(function(o){return o.part!==i.part&&insideRule(i.part,o.part);})?2:hasBase(i.part,'low')?0:1;}
  todo.sort(function(a,b){return rank(a)-rank(b)||pmass(b.part)-pmass(a.part);});
  function clrOf(p){var c=0;(p.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(d&&d.base==='clear')c=Math.max(c,num(rl.d,d.ds));});return c;}
  function farBetween(a,b){var m=0;(a.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(!d||d.base!=='far')return;var k=nk(rl.t);if(k&&(k===nk(b.id)||k===nk(b.name)||k===nk(b.cat)))m=Math.max(m,num(rl.d,d.ds));});return m;}
  /* search region */
  var R;if(shell.n){R={x0:shell.box.min.x,x1:shell.box.max.x,y0:shell.box.min.y,y1:shell.box.max.y,z0:shell.box.min.z,z1:shell.box.max.z};if(shell.role==='frame'){var mg=0.15*Math.max(R.x1-R.x0,R.y1-R.y0,R.z1-R.z0);R.x0-=mg;R.x1+=mg;R.y0-=mg;R.y1+=mg;R.z0-=mg;R.z1+=mg;}}
  else{var vol=INST.reduce(function(s,i){var z=psize(i.part);return s+z[0]*z[1]*z[2];},0),side=Math.max(200,Math.cbrt(vol*5));R={x0:ref[0]-side/2,x1:ref[0]+side/2,y0:0,y1:side,z0:ref[1]-side/2,z1:ref[1]+side/2};}
  var span=Math.max(R.x1-R.x0,R.y1-R.y0,R.z1-R.z0),step=Math.max(10,Math.ceil(span/22/5)*5),placed=0,failed=0;
  var ORI=[[0,0,0,1],[0,0,0.707107,0.707107],[0.707107,0,0,0.707107],[0,0.707107,0,0.707107]];
  todo.forEach(function(inst){
    var iid=inst.iid,it=I[iid],p=inst.part,r=RT[iid],m=pmass(p),best=null,bestS=Infinity,rules=p.rules||[];
    var clr=clrOf(p),others=onList().map(function(o){var ne=nested(p,o.part);return {q:RT[o.iid],nest:ne,need:ne?0:Math.max(clr,clrOf(o.part),farBetween(p,o.part),farBetween(o.part,p)),top:hasBase(o.part,'top')};});
    /* running centre of gravity of what is already placed */
    var cm=sm,cx=sm?sm*shell.cen[0]:0,cz=sm?sm*shell.cen[2]:0;onList().forEach(function(o){var k=pmass(o.part),q=I[o.iid].p;cm+=k;cx+=k*q[0];cz+=k*q[2];});
    /* placed parts that must connect to this one pull it toward them */
    var incoming=[];onList().forEach(function(o){(o.part.rules||[]).forEach(function(rl){var d=ruleDef(rl.r),k=nk(rl.t);if(d&&d.base==='link'&&k&&(k===nk(p.id)||k===nk(p.name)||k===nk(p.cat)))incoming.push({q:I[o.iid].p,r:RT[o.iid],D:linkMax(rl),m:rl.m||'cable'});});});
    var sibs=onList().filter(function(o){return o.part===p;}),mirror=null;if(sibs.length%2===1){var sp=I[sibs[sibs.length-1].iid].p;mirror=[2*ref[0]-sp[0],2*ref[1]-sp[2],sp[1]];}
    it.on=true;it.ext=false;
    if(mirror){it.q=I[sibs[sibs.length-1].iid].q.slice();it.p=[mirror[0],mirror[2],mirror[1]];syncItem(iid);
      var fine=!others.some(function(o){return !o.nest&&(collide(r,o.q)||(o.need&&gap(r,o.q)<o.need));});if(fine&&shell.n){shellTest(r);fine=!r.sHit&&!r.sOut;}
      if(fine)best={p:it.p.slice(),q:it.q};}
    function evalAt(x,y,z,h){
        if(x-h[0]<R.x0-0.01||x+h[0]>R.x1+0.01||y-h[1]<R.y0-0.01||y+h[1]>R.y1+0.01||z-h[2]<R.z0-0.01||z+h[2]>R.z1+0.01)return Infinity;
        it.p=[x,y,z];syncItem(iid);
        var okc=true,pen=0;for(var k=0;k<others.length;k++){var q=others[k].q;if(!others[k].nest&&(collide(r,q)||(others[k].need&&gap(r,q)<others[k].need))){okc=false;break;}
          if(others[k].top&&r.min[1]>=q.max[1]-0.5&&r.min[0]<q.max[0]&&r.max[0]>q.min[0]&&r.min[2]<q.max[2]&&r.max[2]>q.min[2])pen+=400;}
        if(!okc)return Infinity;if(shell.n){shellTest(r);if(r.sHit||r.sOut)return Infinity;}
        /* score: lower is better */
        var nx=(cx+m*x)/(cm+m),nz=(cz+m*z)/(cm+m),s=pen+Math.hypot(nx-ref[0],nz-ref[1])*(1+4*m/total)+0.02*Math.hypot(x-ref[0],z-ref[1])+0.01*(y-R.y0);
        for(var ri=0;ri<rules.length;ri++){var rl=rules[ri],d=ruleDef(rl.r);if(!d)continue;var D=num(rl.d,d.ds||0);
          if(d.base==='low')s+=(y-h[1]-R.y0)*2;else if(d.base==='high')s+=(R.y1-y-h[1])*2;
          else if(d.base==='center')s+=Math.hypot(x-ref[0],z-ref[1])*3;
          else if(d.base==='wall')s+=Math.min(r.min[0]-R.x0,R.x1-r.max[0],r.min[2]-R.z0,R.z1-r.max[2])*2;
          else if(d.base==='top'){s+=(R.y1-y-h[1])*0.5;}
          else if(d.base==='trim')s+=Math.hypot(nx-ref[0],nz-ref[1])*6;
          else if(d.base==='sym'&&mirror)s+=Math.hypot(x-mirror[0],z-mirror[1])*5+Math.abs(y-mirror[2])*5;
          else if(d.base==='link'){var lk=linkOf(inst,rl);if(!lk.missing)s+=relScore(r,lk.to?RT[lk.to]:{min:lk.pt,max:lk.pt},lk.mode,lk.max,lk.a,lk.pt,lk.path&&lk.path.length>2?lk.path[1]:null,[iid,lk.to]);}
          else if(d.base==='near'||d.base==='far'){var ts=targets(rl.t,iid);if(ts.length){var g=Math.min.apply(null,ts.map(function(q2){return gap(r,q2);}));
            if(d.base==='near')s+=Math.max(0,g-D)*3+g*0.2;}}
        }
        for(var ii=0;ii<incoming.length;ii++){var ic=incoming[ii];if(ic.m==='cable'){var qa=ic.q,dd=Math.hypot(qa[0]-x,qa[1]-y,qa[2]-z);s+=Math.max(0,dd-ic.D)*3+dd*0.1;}else if(ic.m!=='via')s+=relScore(ic.r,r,ic.m,ic.D,ic.q,[x,y,z],null,[]);}
        return s;
    }
    for(var oi=0;oi<ORI.length&&!best;oi++){
      it.q=ORI[oi];var h=halfExtents(psize(p),it.q);
      for(var y=R.y0+h[1];y<=R.y1-h[1]+0.01;y+=step)for(var x=R.x0+h[0];x<=R.x1-h[0]+0.01;x+=step)for(var z=R.z0+h[2];z<=R.z1-h[2]+0.01;z+=step){
        var sc=evalAt(x,y,z,h);if(sc<bestS){bestS=sc;best={p:[x,y,z],q:it.q};}
      }
      /* refine around the best grid cell in 5 mm steps */
      if(best){var improved=true,guard=0;while(improved&&guard++<60){improved=false;for(var ax=0;ax<3;ax++)for(var sg=-1;sg<=1;sg+=2){var c=best.p.slice();c[ax]+=sg*5;var s2=evalAt(c[0],c[1],c[2],h);if(s2<bestS-1e-6){bestS=s2;best={p:c,q:it.q};improved=true;}}}}
    }
    if(best){it.p=best.p;it.q=best.q;it.lock=false;var names=rules.filter(function(rl){var d=ruleDef(rl.r);return d&&d.base!=='manual';}).map(ruleName);
      it.why=names.length?t('whyRules')+names.join(', ')+'.':t('whyDefault');placed++;}
    else{it.on=false;failed++;}
    syncItem(iid);
  });
  var guard=0;while(mB.length&&guard++<6){var ready=mB.filter(function(i){return mountRules(i.part).every(function(rl){return linkCands(rl).some(function(c){return !c.inst||I[c.inst.iid].on||mB.indexOf(c.inst)<0;});});});if(!ready.length)ready=mB.slice();mountPlace(ready);mB=mB.filter(function(i){return ready.indexOf(i)<0;});}
  placed+=placedM;failed+=failedM;runChecks();
  selected=null;commit();setView(ui.view);toast(t('tAuto',placed,failed)+(!placed&&failed&&shell.n&&shell.role!=='frame'?' '+t('tTryFrame'):''));
}

/* ================= parts table ================= */
var COLS=[['id','cId','w-m'],['name','cName','w-l'],['nameEn','cNameEn','w-l'],['model','cModel','w-l'],['cat','cCat','w-m'],['qty','cQty','w-s'],['x','cX','w-s'],['y','cY','w-s'],['z','cZ','w-s'],['mass','cMass','w-s'],['massE','cMassE','w-s'],['shape','cShape','w-m'],['rules','cRules','w-l'],['notes','cNotes','w-l'],['src','cSrc','w-l']];
var HEAD={id:['id','מזהה'],name:['name','שם','שם הרכיב','component','part'],nameEn:['name_en','english name','name (english)','שם באנגלית','שם אנגלית'],model:['model','דגם'],cat:['category','cat','קטגוריה','group'],qty:['qty','quantity','כמות'],
  x:['x','length','length_x','x length','אורך','x אורך','x_mm'],y:['y','height','height_y','y height','גובה','y גובה','y_mm'],z:['z','width','width_z','z width','רוחב','z רוחב','z_mm'],
  mass:['mass','mass_kg','mass kg','weight','משקל','מסה','מסה ק"ג','משקל ק"ג'],massE:['mass_empty_kg','empty mass kg','empty mass','מסה ריק','מסה ריק ק"ג'],shape:['shape','צורה'],rules:['rules','כללים'],notes:['notes','הערות','note'],src:['source','מקור','מקור הנתון']};
function slug(s){return String(s||'').toLowerCase().trim().replace(/[^a-z0-9_֐-׿]+/g,'-').replace(/^-|-$/g,'');}
function newPart(o){o=o||{};var id=slug(o.id)||slug(o.name)||uid('c');var base=id,n=2;while(P.parts.some(function(p){return p.id===id;}))id=base+'-'+(n++);
  var sh=String(o.shape||'box').toLowerCase();sh=/x/.test(sh)&&/cyl|גליל/.test(sh)?'cylx':/z/.test(sh)&&/cyl|גליל/.test(sh)?'cylz':/cyl|גליל/.test(sh)?'cyly':'box';
  var p={id:id,name:String(o.name||id),model:String(o.model||''),nameEn:String(o.nameEn||'').trim(),cat:String(o.cat||''),qty:Math.max(1,Math.round(num(o.qty,1))),size:[num(o.x,50),num(o.y,50),num(o.z,50)],mass:num(o.mass,0),shape:sh,rules:Array.isArray(o.rules)?o.rules:parseRules(o.rules),notes:String(o.notes||''),src:String(o.src||'')};
  if(o.massE!==undefined&&o.massE!==''&&o.massE!==null&&isFinite(Number(o.massE)))p.massE=Number(o.massE);return p;}
function partsChanged(){histLater();normAll();rebuildInst();buildRuntime();syncAll();refreshUI();touch();}
function setPartField(p,k,v){
  if(k==='x')p.size[0]=num(v,p.size[0]);else if(k==='y')p.size[1]=num(v,p.size[1]);else if(k==='z')p.size[2]=num(v,p.size[2]);
  else if(k==='qty')p.qty=Math.max(1,Math.round(num(v,1)));else if(k==='mass')p.mass=num(v,0);
  else if(k==='massE'){if(v==='')delete p.massE;else p.massE=num(v,0);}
  else if(k==='shape')p.shape=v;
  else if(k==='id'){var nid=slug(v);if(nid&&!P.parts.some(function(q){return q!==p&&q.id===nid;})){var old=p.id;p.id=nid;var it=P.work.items,ni={};Object.keys(it).forEach(function(key){ni[key===old?nid:key.indexOf(old+'#')===0?nid+key.slice(old.length):key]=it[key];});P.work.items=ni;
    (P.points||[]).forEach(function(q){if(q.part===old)q.part=nid;});P.shells.forEach(function(S){if(S.part===old)S.part=nid;});}}
  else p[k]=v;
  P.example=false;partsChanged();if(k==='mass'||k==='qty'){rebuildShell();syncAll();refreshUI();}}
/* part window: every value of one part, its rules, and the connections from and to it */
var pmPart=null;
function openPart(p){pmPart=p;renderPart();$('#partModal').hidden=false;}
function incomingTo(p){var out=[];P.parts.forEach(function(q){if(q===p)return;(q.rules||[]).forEach(function(rl){var d=ruleDef(rl.r),k=nk(rl.t);if(d&&d.base==='link'&&k&&(k===nk(p.id)||k===nk(p.name)||k===nk(p.cat)))out.push({q:q,rl:rl});});});return out;}
function renderPart(){var p=pmPart;if(!p||P.parts.indexOf(p)<0){$('#partModal').hidden=true;return;}
  $('#pmTitle').textContent=p.name+(p.id===framePartId()?' · '+t('frameModel'):'');
  var f=$('#pmFields');f.textContent='';
  COLS.forEach(function(c){var k=c[0];if(k==='rules')return;var l=el('label','f'+(k==='name'||k==='model'||k==='notes'||k==='src'?' wide':''));l.appendChild(el('span','',t(c[1])));var inp;
    if(k==='shape'){inp=el('select');[['box','shBox'],['cylx','shCylX'],['cyly','shCylY'],['cylz','shCylZ']].forEach(function(o){var op=el('option','',t(o[1]));op.value=o[0];inp.appendChild(op);});inp.value=p.shape||'box';}
    else{inp=el('input');var isNum=['qty','x','y','z','mass','massE'].indexOf(k)>=0;inp.type=isNum?'number':'text';if(isNum||k==='id'){inp.step='any';inp.dir='ltr';}inp.value=k==='x'?p.size[0]:k==='y'?p.size[1]:k==='z'?p.size[2]:(p[k]===undefined?'':p[k]);if(k==='nameEn'){inp.dir='ltr';inp.placeholder=autoEn(p);inp.title=t('nameEnTip');}}
    inp.onchange=function(){setPartField(p,k,inp.value);if(!$('#tableModal').hidden)renderGrid();renderPart();};l.appendChild(inp);f.appendChild(l);});
  var sl=el('label','f wide spinrow'),cb=el('input');cb.type='checkbox';cb.style.width='auto';cb.checked=isSpin(p);cb.onchange=function(){p.rules=(p.rules||[]).filter(function(r){return r.r!=='spin';});if(cb.checked)p.rules.push({r:'spin'});rulesChanged(true);renderPart();};sl.appendChild(cb);sl.appendChild(el('span','',t('spinL')));f.appendChild(sl);
  var ta=$('#pmRules');ta.value=rulesText(p.rules);
  ta.onchange=function(){var segs=ta.value.split(/[;\n]/).map(function(x){return x.trim();}).filter(Boolean),bad=segs.filter(function(x){return !ruleDef(x.split(':')[0].trim());});
    if(bad.length){toast(t('tBadRules',bad.join(', ')));ta.value=rulesText(p.rules);return;}p.rules=parseRules(ta.value);rulesChanged(true);renderPart();};
  $('#pmDel').onclick=function(){confirmBox(t('qDelPart',p.name),function(){incomingTo(p).forEach(function(x){if(nk(x.rl.t)!==nk(p.cat))x.q.rules.splice(x.q.rules.indexOf(x.rl),1);});P.parts.splice(P.parts.indexOf(p),1);P.points=(P.points||[]).filter(function(q){return q.part!==p.id;});P.shells.forEach(function(S){if(S.part===p.id)delete S.part;});$('#partModal').hidden=true;selected=null;partsChanged();rebuildShell();syncAll();commit();renderShells();if(!$('#tableModal').hidden)renderGrid();});};
  var box=$('#pmLinks');box.textContent='';
  var rows=[];(p.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(d&&d.base==='link')rows.push({own:p,rl:rl,out:true});});incomingTo(p).forEach(function(x){rows.push({own:x.q,rl:x.rl,out:false});});
  if(!rows.length)box.appendChild(el('p','fine',t('pmNoLinks')));
  rows.forEach(function(x){var rl=x.rl,r=el('div','pmrow'),other=x.out?nodeName(P.parts.some(function(q){return q.id===rl.t;})?rl.t:'?:'+rl.t):x.own.name;
    if(x.out&&!P.parts.some(function(q){return q.id===rl.t;})){var pq=(P.points||[]).filter(function(q){return nk(q.id)===nk(rl.t)||nk(q.name)===nk(rl.t);})[0];other=pq?'◎ '+pq.name:rl.t;}
    var dt=el('span','dot');dt.style.background=KCOL[rl.k||'data']||KCOL.other;r.appendChild(dt);
    r.appendChild(el('span','pmname',(x.out?'→ ':'← ')+other));
    var ks=el('select');KINDS.forEach(function(k){var o=el('option','',t('k_'+k));o.value=k;ks.appendChild(o);});ks.value=rl.k||'data';ks.onchange=function(){setKind(rl,ks.value);rulesChanged(true);renderPart();};r.appendChild(ks);
    var ms=el('select');modeOpts(rl.k,rl.m||'cable').forEach(function(k){var o=el('option','',t('m_'+k));o.value=k;ms.appendChild(o);});ms.value=rl.m||'cable';ms.onchange=function(){if(ms.value==='cable')delete rl.m;else rl.m=ms.value;delete rl.d;rulesChanged(true);renderPart();};r.appendChild(ms);
    var li=el('input');li.type='number';li.step='any';li.dir='ltr';li.className='w-s';li.placeholder=String(linkMax({m:rl.m}));li.value=rl.d===undefined||rl.d===''?'':rl.d;li.title=t('mapMax');li.onchange=function(){if(li.value==='')delete rl.d;else rl.d=num(li.value,300);rulesChanged(true);renderPart();};r.appendChild(li);
    var ls=checks.links.filter(function(l){return l.rl===rl;}),st=el('span','mono');st.dir='ltr';
    if(!ls.length||ls.every(function(l){return l.missing;}))st.textContent='—';else{var bad=ls.filter(function(l){return !l.ok&&!l.missing;});st.textContent=fmt(ls[0].len)+' / '+fmt(ls[0].max);if(bad.length)st.style.color='var(--crit)';}
    r.appendChild(st);
    if(ls.some(function(l){return !l.ok&&!l.missing;}))r.appendChild(btn('small',t('snapOne'),function(){snapAll([rl]);renderPart();}));
    r.appendChild(btn('small danger','✕',function(){x.own.rules.splice(x.own.rules.indexOf(rl),1);rulesChanged(true);renderPart();}));
    box.appendChild(r);
    if(x.out&&unitCount(p)>1){var C=linkCands(rl);if(C.length>1){var ur=el('div','pmunits');ur.appendChild(el('span','fine',t('units')+':'));
      for(var u=1;u<=unitCount(p);u++)(function(u){var lab=el('label','pmu');lab.appendChild(el('span','',String(u)+' →'));var sel=el('select'),o0=el('option','',t('unitAuto')+' ('+(C.length===unitCount(p)?C[u-1].label:t('nearest'))+')');o0.value='0';sel.appendChild(o0);
        C.forEach(function(c,ix){var o=el('option','',c.label);o.value=String(ix+1);sel.appendChild(o);});sel.value=String(rl.u&&rl.u[u-1]||0);
        sel.onchange=function(){var n=unitCount(p);rl.u=(rl.u||[]).slice(0,n);while(rl.u.length<n)rl.u.push(0);rl.u[u-1]=+sel.value;if(!rl.u.some(function(v){return v>0;}))delete rl.u;rulesChanged(true);renderPart();};lab.appendChild(sel);ur.appendChild(lab);})(u);
      box.appendChild(ur);}}
  });
  if(rows.some(function(x){return x.out&&unitCount(p)>1;}))box.appendChild(el('p','fine',t('unitHint')));
  renderPattern(p);
}
/* pattern: lay the copies of one part around an axis (of a part, the model or the reference point) or in a row */
function renderPattern(p){var box=$('#pmPat');box.textContent='';$('#pmPatWrap').hidden=unitCount(p)<2;if(unitCount(p)<2)return;
  var pt=p.pat=p.pat||{type:'circ',around:'ref',axis:'y',r:'',a0:'',step:100,rot:true};
  var f=el('div','fields');
  function sel(lbl,key,opts){var l=el('label','f');l.appendChild(el('span','',t(lbl)));var s2=el('select');opts.forEach(function(o){var op=el('option','',o[1]);op.value=o[0];s2.appendChild(op);});s2.value=pt[key];s2.onchange=function(){pt[key]=s2.value;touch();renderPattern(p);};l.appendChild(s2);f.appendChild(l);}
  function inp(lbl,key,ph){var l=el('label','f');l.appendChild(el('span','',t(lbl)));var i2=el('input');i2.type='number';i2.step='any';i2.dir='ltr';i2.value=pt[key];if(ph!==undefined)i2.placeholder=ph;i2.onchange=function(){pt[key]=i2.value===''?'':num(i2.value,0);touch();};l.appendChild(i2);f.appendChild(l);}
  sel('kind','type',[['circ',t('patCirc')],['lin',t('patLin')]]);
  sel('patAxis','axis',[['x','X'],['y','Y'],['z','Z']]);
  if(pt.type==='circ'){var ar=[['ref',t('patRef')]];if(shell.n)ar.push(['model',t('patModel')]);INST.forEach(function(i){if(i.part!==p&&P.work.items[i.iid].on)ar.push([i.iid,i.label]);});if(!ar.some(function(a){return a[0]===pt.around;}))pt.around='ref';
    sel('patAround','around',ar);var g=patGuess(p);inp('patR','r',g?fmt(g.r):'');inp('patA0','a0',g?fmt(g.a):'');}
  else inp('patStep','step');
  box.appendChild(f);var ck=el('label','row fine');ck.style.flexWrap='nowrap';var cb=el('input');cb.type='checkbox';cb.style.width='auto';cb.checked=pt.rot!==false;cb.onchange=function(){pt.rot=cb.checked;touch();};ck.appendChild(cb);ck.appendChild(el('span','',t('patRot')));if(pt.type==='circ')box.appendChild(ck);
  box.appendChild(btn('small solid',t('patGo'),function(){applyPattern(p);renderPart();}));box.appendChild(el('p','fine',t('patHint')));}
function patCentre(pt){if(pt.around==='model'&&shell.n){var c=shell.box.getCenter(new THREE.Vector3());return [c.x,c.y,c.z];}if(INST_BY[pt.around]&&P.work.items[pt.around].on)return P.work.items[pt.around].p.slice();var r=checks.ref;return [r[0],0,r[1]];}
function patPlane(ax){return ax==='x'?[1,2]:ax==='z'?[0,1]:[0,2];}
/* radius and angle of copy 1 around the chosen centre, used as defaults */
function patGuess(p){var it=P.work.items[p.id+'#1'];if(!it||!it.on)return null;var c=patCentre(p.pat),pl=patPlane(p.pat.axis),du=it.p[pl[0]]-c[pl[0]],dv=it.p[pl[1]]-c[pl[1]];return {r:Math.hypot(du,dv),a:Math.atan2(dv,du)*180/PI};}
function applyPattern(p){var pt=p.pat,n=unitCount(p),first=P.work.items[p.id+'#1'];if(!first.on)placeAtHome(p.id+'#1');
  var ax=pt.axis||'y',ai=ax==='x'?0:ax==='y'?1:2,base=first.p.slice(),q1=new THREE.Quaternion(first.q[0],first.q[1],first.q[2],first.q[3]),moved=[];
  var c=patCentre(pt),pl=patPlane(ax),g=patGuess(p)||{r:300,a:0},r=pt.r===''||pt.r===undefined?g.r:num(pt.r,g.r),a0=(pt.a0===''||pt.a0===undefined?g.a:num(pt.a0,0))*PI/180,sgn=ax==='y'?-1:1;
  for(var i=0;i<n;i++){var iid=p.id+'#'+(i+1),it=P.work.items[iid];if(it.lock&&i>0)continue;var old=it.on?it.p.slice():null,np=base.slice(),nq=first.q.slice();
    if(pt.type==='lin'){np[ai]=base[ai]+i*num(pt.step,100);}
    else{var a=a0+i*2*PI/n;np[pl[0]]=c[pl[0]]+r*Math.cos(a);np[pl[1]]=c[pl[1]]+r*Math.sin(a);
      if(pt.rot!==false){var rq=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(ai===0?1:0,ai===1?1:0,ai===2?1:0),sgn*(a-a0)).multiply(q1);nq=[rq.x,rq.y,rq.z,rq.w].map(function(v){return Math.round(v*1e6)/1e6;});}}
    it.on=true;it.p=np.map(function(v){return Math.round(v*100)/100;});it.q=nq;it.why=null;syncItem(iid);moved.push(iid);
    /* parts fixed onto this copy come along */
    if(old){var keep=ui.enforce;ui.enforce=true;var fl=followers(iid);ui.enforce=keep;fl.forEach(function(f2){if(f2===iid||INST_BY[f2].part===p)return;var fi=P.work.items[f2];fi.p=[0,1,2].map(function(a2){return Math.round((fi.p[a2]+it.p[a2]-old[a2])*100)/100;});syncItem(f2);});}}
  var only=[];P.parts.forEach(function(q){(q.rules||[]).forEach(function(rl){var d=ruleDef(rl.r);if(d&&d.base==='link'&&FOLLOW[rl.m]&&nk(rl.t)&&(nk(rl.t)===nk(p.id)||nk(rl.t)===nk(p.name)))only.push(rl);});});
  runChecks();if(only.length&&checks.links.some(function(l){return only.indexOf(l.rl)>=0&&!l.ok&&!l.missing;})){var tt=toast;toast=function(){};try{snapAll(only);}finally{toast=tt;}}else commit();toast(t('tPat',moved.length));}
function renderGrid(){
  var tb=$('#grid');tb.textContent='';var tr=el('tr');COLS.forEach(function(c){tr.appendChild(el('th','',t(c[1])));});tr.appendChild(el('th',''));var th=el('thead');th.appendChild(tr);tb.appendChild(th);
  var body=el('tbody');
  P.parts.forEach(function(p,ri){var r=el('tr');
    COLS.forEach(function(c){var td=el('td'),k=c[0],inp;
      if(k==='shape'){inp=el('select');[['box','shBox'],['cylx','shCylX'],['cyly','shCylY'],['cylz','shCylZ']].forEach(function(o){var op=el('option','',t(o[1]));op.value=o[0];inp.appendChild(op);});inp.value=p.shape||'box';inp.onchange=function(){p.shape=inp.value;partsChanged();};}
      else if(k==='rules'){inp=btn('small',(p.rules||[]).length?(p.rules||[]).map(function(x){return x.r;}).join(', '):'+ '+t('cRules'),function(){openDrawer(p);});inp.style.maxWidth='170px';inp.style.overflow='hidden';inp.style.textOverflow='ellipsis';}
      else{inp=el('input');var isNum=['qty','x','y','z','mass','massE'].indexOf(k)>=0;inp.type=isNum?'number':'text';if(isNum){inp.step='any';inp.dir='ltr';}
        inp.value=k==='x'?p.size[0]:k==='y'?p.size[1]:k==='z'?p.size[2]:(p[k]===undefined?'':p[k]);
        if(k==='id'){inp.dir='ltr';}if(k==='nameEn'){inp.dir='ltr';inp.placeholder=autoEn(p);inp.title=t('nameEnTip');}
        inp.onchange=function(){setPartField(p,k,inp.value);if(k==='id')inp.value=p.id;};}
      inp.classList.add(c[2]);inp.id='g_'+ri+'_'+k;td.appendChild(inp);r.appendChild(td);});
    var td=el('td');td.appendChild(btn('small danger','✕',function(){P.parts.splice(ri,1);partsChanged();renderGrid();}));r.appendChild(td);body.appendChild(r);});
  tb.appendChild(body);
}
function rowsToParts(rows){ /* rows: array of arrays, first row headers */
  if(!rows.length)return [];var hdr=rows[0].map(function(h){return String(h||'').toLowerCase().trim();}),map={};
  Object.keys(HEAD).forEach(function(k){var i=-1;HEAD[k].some(function(a){i=hdr.indexOf(a);return i>=0;});if(i>=0)map[k]=i;});
  if(map.name===undefined&&map.id===undefined)return [];
  var out=[];rows.slice(1).forEach(function(r){var o={};Object.keys(map).forEach(function(k){o[k]=r[map[k]];});if(!String(o.name||o.id||'').trim())return;if(/^\s*#/.test(String(o.id||o.name)))return;out.push(o);});return out;
}
function addRows(objs,replace){if(!objs.length){toast(t('tNoRows'));return;}if(replace){P.parts=[];P.work.items={};}objs.forEach(function(o){P.parts.push(newPart(o));});P.example=false;partsChanged();renderGrid();renderProjects();toast(t('tRows',objs.length));}
function importTable(file){file.arrayBuffer().then(function(buf){var wb=XLSX.read(buf,{type:'array'}),ws=wb.Sheets[wb.SheetNames[0]],rows=XLSX.utils.sheet_to_json(ws,{header:1,defval:''});addRows(rowsToParts(rows),$('#pasteReplace').checked);}).catch(function(){toast(t('tBad')+file.name);});}
/* the project's current parts table as an Excel file, in the template's columns so it can be imported back */
function tableBlob(){var h=['id','name','name_en','model','category','qty','length_x','height_y','width_z','mass_kg','mass_empty_kg','shape','rules','notes','source'],SH={box:'box',cylx:'cylinder x',cyly:'cylinder y',cylz:'cylinder z'};
  var rows=[h].concat(P.parts.map(function(p){return [p.id,p.name,p.nameEn||'',p.model||'',p.cat||'',p.qty,p.size[0],p.size[1],p.size[2],p.mass,p.massE!==undefined?p.massE:'',SH[p.shape]||'box',rulesText(p.rules),p.notes||'',p.src||''];}));
  var ws=XLSX.utils.aoa_to_sheet(rows);ws['!cols']=h.map(function(k){return {wch:k==='rules'||k==='notes'||k==='source'?40:k==='name'||k==='model'?28:12};});
  var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'components');if(lang==='he')wb.Workbook={Views:[{RTL:true}]};
  return new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});}
function templateBlob(){
  var h=['id','name','name_en','model','category','qty','length_x','height_y','width_z','mass_kg','mass_empty_kg','shape','rules','notes','source'];
  var rows=[h,['# example','Battery','Battery','','Power',1,200,50,120,2,'','box','low; top','delete this row','example, not real data'],['# example','Tank','Tank','','Fluid',1,160,200,160,4.5,0.5,'cylinder y','center:20','delete this row','example, not real data']];
  var ws=XLSX.utils.aoa_to_sheet(rows);ws['!cols']=h.map(function(){return {wch:16};});
  var rr=[['code','name','needs target','default distance mm','what it means','how to write it']];
  bank().forEach(function(r){rr.push([r.id,r.n[1]||r.n[0],r.tg?'yes':'',r.ds!==undefined?r.ds:'',r.d[1]||r.d[0],r.tg?r.id+':<part id>:'+r.ds:(r.ds!==undefined?r.id+':'+r.ds:r.id)]);});
  var ws2=XLSX.utils.aoa_to_sheet(rr);ws2['!cols']=[{wch:10},{wch:30},{wch:12},{wch:18},{wch:90},{wch:26}];
  var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'components');XLSX.utils.book_append_sheet(wb,ws2,'rules');
  return new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}

/* ================= rule bank drawer ================= */
var drawerPart=null;
function openDrawer(p){drawerPart=p||null;$('#drawer').hidden=false;renderDrawer();}
function renderDrawer(){
  var p=drawerPart,box=$('#ruleList');box.textContent='';$('#drawerFor').textContent=p?t('forPart')+p.name:t('bankOnly');
  var sel=$('#nrBase');if(!sel.children.length||sel.dataset.l!==lang){sel.textContent='';sel.dataset.l=lang;BANK.filter(function(r){return r.id===r.base||r.base==='manual'&&r.id==='los';}).forEach(function(r){var o=el('option','',r.base==='manual'?t('manual'):r.n[lang==='he'?0:1]);o.value=r.base;sel.appendChild(o);});}
  bank().forEach(function(d){
    var cur=p?(p.rules||[]).filter(function(r){return r.r===d.id;})[0]:null,card=el('div','rule'+(cur?' onr':'')),h=el('h4');
    if(p){var cb=el('input');cb.type='checkbox';cb.id='rk_'+d.id;cb.style.width='auto';cb.checked=!!cur;cb.onchange=function(){p.rules=p.rules||[];if(cb.checked){var nr={r:d.id};if(d.tg)nr.t='';if(d.ds!==undefined)nr.d=d.ds;p.rules.push(nr);}else p.rules=p.rules.filter(function(r){return r.r!==d.id;});rulesChanged();};h.appendChild(cb);}
    var lb=el('label','',d.n[lang==='he'?0:1]||d.n[0]);if(p)lb.htmlFor='rk_'+d.id;h.appendChild(lb);var cd=el('span','code',d.id);cd.dir='ltr';h.appendChild(cd);
    if(d.custom){h.appendChild(el('span','pill',t('custom')));h.appendChild(btn('small danger','✕',function(){P.customRules=P.customRules.filter(function(x){return x!==d;});P.parts.forEach(function(q){q.rules=(q.rules||[]).filter(function(r){return r.r!==d.id;});});rulesChanged();}));}
    card.appendChild(h);card.appendChild(el('p','',d.d[lang==='he'?0:1]||d.d[0]));
    if(cur&&(d.tg||(d.ds!==undefined&&d.base!=='manual'))){var row=el('div','fields');
      if(d.tg){var l=el('label','f');l.appendChild(el('span','',t('target')));var s=el('select');s.id='rt_'+d.id;var o0=el('option','','—');o0.value='';s.appendChild(o0);
        function grp(label,items){if(!items.length)return;var g=el('optgroup');g.label=label;items.forEach(function(x){var o=el('option','',x[1]);o.value=x[0];g.appendChild(o);});s.appendChild(g);}
        grp(t('optParts'),P.parts.filter(function(q){return q!==p;}).map(function(q){return [q.id,q.name];}));grp(t('optPoints'),(P.points||[]).filter(function(q){return !q.part;}).map(function(q){return [q.id,q.name];}));grp(t('optCats'),cats().filter(function(c){return c!=='—';}).map(function(c){return [c,c];}));
        s.value=cur.t||'';if(cur.t&&s.value!==cur.t){[].some.call(s.options,function(o){if(nk(o.value)===nk(cur.t)){s.value=o.value;return true;}});}s.onchange=function(){cur.t=s.value;rulesChanged(true);};l.appendChild(s);row.appendChild(l);}
      if(d.ds!==undefined){var l2=el('label','f');l2.appendChild(el('span','',t('dist')));var i=el('input');i.type='number';i.id='rd_'+d.id;i.min=0;i.step=5;i.value=num(cur.d,d.ds);i.onchange=function(){cur.d=num(i.value,d.ds);rulesChanged(true);};l2.appendChild(i);row.appendChild(l2);}
      if(d.base==='link'){var l3=el('label','f');l3.appendChild(el('span','',t('kind')));var ks=el('select');ks.id='rk2_'+d.id;KINDS.forEach(function(k){var o=el('option','',t('k_'+k));o.value=k;ks.appendChild(o);});ks.value=cur.k||'data';ks.onchange=function(){cur.k=ks.value;rulesChanged(true);};l3.appendChild(ks);row.appendChild(l3);
        var l4=el('label','f');l4.appendChild(el('span','',t('mode')));var ms=el('select');ms.id='rk3_'+d.id;modeOpts(cur.k,cur.m||'cable').forEach(function(k){var o=el('option','',t('m_'+k));o.value=k;ms.appendChild(o);});ms.value=cur.m||'cable';ms.onchange=function(){cur.m=ms.value;rulesChanged(true);};l4.appendChild(ms);row.appendChild(l4);}
      card.appendChild(row);}
    box.appendChild(card);});
}
function rulesChanged(keep){P.example=false;if(spinSig()!==SPIN_SIG){buildRuntime();syncAll();if(curPage==='sketch')setTimeout(function(){skRender(false);},0);}histLater();normAll();if(!$('#partModal').hidden)setTimeout(renderPart,0);autoShow();runChecks();snapMounts();refreshUI();requestRender();touch();if(!$('#tableModal').hidden)renderGrid();if(!keep)renderDrawer();}

/* ================= CAD file import ================= */
var pending=[],occtP=null;
function loadOcct(){
  if(occtP)return occtP;toast(t('tStep'));
  occtP=new Promise(function(res,rej){var s=document.createElement('script');s.src='lib/occt-import-js.js';s.onload=function(){try{window.occtimportjs({locateFile:function(n){return 'lib/'+n;}}).then(res,rej);}catch(e){rej(e);}};s.onerror=rej;document.head.appendChild(s);});
  occtP.catch(function(){occtP=null;});return occtP;
}
function parseCad(name,buf){
  if(/\.stl$/i.test(name)){var g=new THREE.STLLoader().parse(buf);if(g.index)g=g.toNonIndexed();return Promise.resolve(new Float32Array(g.attributes.position.array));}
  if(/\.obj$/i.test(name)){var obj=new THREE.OBJLoader().parse(new TextDecoder().decode(buf)),arr=[];obj.updateMatrixWorld(true);
    obj.traverse(function(o){if(o.isMesh){var gg=o.geometry.index?o.geometry.toNonIndexed():o.geometry,pa=gg.attributes.position;for(var i=0;i<pa.count;i++)arr.push(pa.getX(i),pa.getY(i),pa.getZ(i));}});return Promise.resolve(new Float32Array(arr));}
  if(/\.(step|stp)$/i.test(name))return loadOcct().then(function(occt){var r=occt.ReadStepFile(new Uint8Array(buf),null);if(!r||!r.success)throw new Error('step');var arr=[];
    r.meshes.forEach(function(m){var pos=m.attributes.position.array,idx=m.index?m.index.array:null;if(idx)for(var i=0;i<idx.length;i++){var k=idx[i]*3;arr.push(pos[k],pos[k+1],pos[k+2]);}else for(var j=0;j<pos.length;j++)arr.push(pos[j]);});return new Float32Array(arr);});
  return Promise.reject(new Error('type'));
}
function guessKind(pos){ /* signed volume vs bounding box: thin-walled shells fill little of their box */
  var v=0,mn=[Infinity,Infinity,Infinity],mx=[-Infinity,-Infinity,-Infinity];
  for(var i=0;i<pos.length;i+=9){v+=(pos[i]*(pos[i+4]*pos[i+8]-pos[i+5]*pos[i+7])-pos[i+1]*(pos[i+3]*pos[i+8]-pos[i+5]*pos[i+6])+pos[i+2]*(pos[i+3]*pos[i+7]-pos[i+4]*pos[i+6]))/6;
    for(var k=0;k<9;k++){var a=k%3;if(pos[i+k]<mn[a])mn[a]=pos[i+k];if(pos[i+k]>mx[a])mx[a]=pos[i+k];}}
  var bv=(mx[0]-mn[0])*(mx[1]-mn[1])*(mx[2]-mn[2]);return bv>0&&Math.abs(v)/bv>0.45?'solid':'hollow';
}
function addCadFiles(files){
  var list=Array.prototype.slice.call(files);if(!list.length)return;
  if(list.some(function(f){return /\.x_t$|\.x_b$/i.test(f.name);}))toast(t('tXt'));
  list=list.filter(function(f){return /\.(stl|obj|step|stp)$/i.test(f.name);});if(!list.length)return;
  pending=list.map(function(f){var base=f.name.replace(/\.[^.]+$/,''),s=slug(base),m=P.parts.filter(function(p){return s&&(s===p.id||s.indexOf(p.id)>=0||s===slug(p.name)||(slug(p.name)&&s.indexOf(slug(p.name))>=0));})[0];
    return {file:f,name:base.slice(0,40),role:m?'part':'shell',part:m?m.id:(P.parts[0]?P.parts[0].id:''),unit:'1',up:/\.(step|stp)$/i.test(f.name)?'z':'y'};});
  renderFileGrid();$('#fileModal').hidden=false;
}
function renderFileGrid(){
  var tb=$('#fileGrid');tb.textContent='';var tr=el('tr');[t('fFile'),t('fRole'),t('fPart'),t('units'),t('upAxis')].forEach(function(h){tr.appendChild(el('th','',h));});tb.appendChild(tr);
  pending.forEach(function(f,i){var r=el('tr');r.appendChild(el('td','',f.file.name));
    var role=el('select');role.id='fr_'+i;[['shell','fShell'],['part','fPart']].forEach(function(o){var op=el('option','',t(o[1]));op.value=o[0];role.appendChild(op);});role.value=f.role;if(!P.parts.length)role.disabled=true;
    var ps=el('select');ps.id='fp_'+i;P.parts.forEach(function(p){var op=el('option','',p.name);op.value=p.id;ps.appendChild(op);});ps.value=f.part;ps.disabled=f.role!=='part';
    role.onchange=function(){f.role=role.value;ps.disabled=f.role!=='part';};ps.onchange=function(){f.part=ps.value;};
    var un=el('select');un.id='fu_'+i;[['1','mm'],['10','cm'],['1000','m'],['25.4','inch']].forEach(function(o){var op=el('option','',o[1]);op.value=o[0];un.appendChild(op);});un.value=f.unit;un.onchange=function(){f.unit=un.value;};
    var up=el('select');up.id='fa_'+i;['y','z'].forEach(function(a){var op=el('option','',a.toUpperCase());op.value=a;up.appendChild(op);});up.value=f.up;up.onchange=function(){f.up=up.value;};
    [role,ps,un,up].forEach(function(x){var td=el('td');td.appendChild(x);r.appendChild(td);});tb.appendChild(r);});
}
function commitFiles(){
  $('#fileModal').hidden=true;var chain=Promise.resolve(),lastShell=null,failed=[];
  pending.forEach(function(f){chain=chain.then(function(){return f.file.arrayBuffer();}).then(function(buf){return parseCad(f.file.name,buf);}).then(function(pos){
    if(!pos.length||pos.length%9)throw new Error('empty');var id=uid('g');geo[id]=pos;saveGeo(id);
    if(f.role==='part'){var p=P.parts.filter(function(q){return q.id===f.part;})[0];if(!p)throw new Error('part');p.mesh={id:id,unit:f.unit,up:f.up,turn:'0'};
      var g=transformGeo(pos,p.mesh,true),z=g.boundingBox.getSize(new THREE.Vector3());p.size=[Math.round(z.x*10)/10,Math.round(z.y*10)/10,Math.round(z.z*10)/10];g.dispose();}
    else{var nS={id:id,name:f.name,unit:f.unit,up:f.up,turn:'0',under:0,kind:guessKind(pos)};var gf=guessFramePart();if(gf){nS.role='frame';nS.part=gf;}P.shells.push(nS);lastShell=id;}
  }).catch(function(e){failed.push(f.file.name);if(/\.(step|stp)$/i.test(f.file.name))toast(t('tStepFail'));});});
  chain.then(function(){pending=[];P.example=false;if(lastShell)P.work.shellId=lastShell;rebuildInst();buildRuntime();rebuildShell();syncAll();commit();renderShells();renderProjects();setView(ui.view);
    if(failed.length&&!/\.(step|stp)$/i.test(failed[0]))toast(t('tBad')+failed.join(', '));if(lastShell)$('#shSet').open=true;});
}

/* ================= storage: IndexedDB (always) + account sync (when the page runs as a Claude artifact) ================= */
var mem={};
function idb(){return new Promise(function(res,rej){try{var rq=indexedDB.open('config-studio',1);rq.onupgradeneeded=function(){rq.result.createObjectStore('kv');};rq.onsuccess=function(){res(rq.result);};rq.onerror=function(){rej(rq.error);};}catch(e){rej(e);}});}
function kvDo(mode,fn){return idb().then(function(db){return new Promise(function(res,rej){var tx=db.transaction('kv',mode),rq=fn(tx.objectStore('kv'));tx.oncomplete=function(){res(rq&&rq.result);};tx.onerror=function(){rej(tx.error);};});});}
function kvSet(k,v){mem[k]=v;return kvDo('readwrite',function(s){return s.put(v,k);}).catch(function(){});}
function kvGet(k){return kvDo('readonly',function(s){return s.get(k);}).catch(function(){return mem[k];});}
function kvDel(k){delete mem[k];return kvDo('readwrite',function(s){return s.delete(k);}).catch(function(){});}
function saveGeo(id){kvSet('geo:'+id,geo[id].buffer.slice(0));pushGeo(id);}
var saveT,remote={col:null,ok:false,partial:false};
function touch(){P.updatedAt=Date.now();clearTimeout(saveT);saveT=setTimeout(persist,900);}
function persist(){kvSet('proj:'+P.id,JSON.stringify(P));kvSet('index',JSON.stringify({ids:projects.map(function(p){return p.id;}),cur:P.id,lang:lang}));pushRemote(P);}
function storageNote(){$('#storage').textContent=remote.ok?(remote.partial?t('remPartial'):t('remSaved')):t('locSaved');}
function withTimeout(p,ms){return Promise.race([p,new Promise(function(_,rej){setTimeout(function(){rej(new Error('timeout'));},ms);})]);}
function pushRemote(p){if(!remote.col)return;var s=JSON.stringify(p);if(s.length>230000){remote.partial=true;storageNote();return;}
  remote.col.doc('proj_'+p.id).set({kind:'proj',id:p.id,updatedAt:p.updatedAt,json:s}).then(function(){remote.ok=true;storageNote();}).catch(function(){remote.ok=false;storageNote();});}
/* geometry goes up as 16-bit quantised chunks so the same shells open on another computer */
function b64(u8){var s='';for(var i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s);}
function unb64(str){var bin=atob(str),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u;}
function packGeo(pos){var mn=[Infinity,Infinity,Infinity],mx=[-Infinity,-Infinity,-Infinity],i,a;for(i=0;i<pos.length;i++){a=i%3;if(pos[i]<mn[a])mn[a]=pos[i];if(pos[i]>mx[a])mx[a]=pos[i];}
  var q=new Uint16Array(pos.length);for(i=0;i<pos.length;i++){a=i%3;q[i]=mx[a]>mn[a]?Math.round((pos[i]-mn[a])/(mx[a]-mn[a])*65535):0;}return {mn:mn,mx:mx,data:b64(new Uint8Array(q.buffer))};}
function unpackGeo(o){var q=new Uint16Array(unb64(o.data).buffer),pos=new Float32Array(q.length);for(var i=0;i<q.length;i++){var a=i%3;pos[i]=o.mn[a]+q[i]/65535*(o.mx[a]-o.mn[a]);}return pos;}
function pushGeo(id){if(!remote.col||!geo[id])return;var pk=packGeo(geo[id]),CH=180000,n=Math.ceil(pk.data.length/CH);if(n>24){remote.partial=true;storageNote();return;}
  var chain=Promise.resolve();for(var i=0;i<n;i++)(function(i){chain=chain.then(function(){return remote.col.doc('geo_'+id+'_'+i).set({kind:'geo',gid:id,i:i,n:n,mn:pk.mn,mx:pk.mx,data:pk.data.slice(i*CH,(i+1)*CH)});});})(i);
  chain.catch(function(){remote.partial=true;storageNote();});}
function initRemote(){
  if(!window.claude||typeof window.claude.use!=='function'){storageNote();return Promise.resolve();}
  return withTimeout(Promise.all([window.claude.use('db'),window.claude.use('user')]),11000).then(function(r){
    if(!r[0]||!r[1])throw new Error('none');return r[1].id().then(function(id){if(!id)throw new Error('noid');remote.col=r[0].collection('data/users/'+id);return withTimeout(remote.col.get(),10000);});
  }).then(function(snap){
    var chunks={},changed=false;
    snap.docs.forEach(function(d){var o=d.data()||{};
      if(o.kind==='proj'&&o.json){try{var rp=JSON.parse(o.json),lp=projects.filter(function(p){return p.id===rp.id;})[0];
        if(!lp){projects.push(rp);changed=true;}else if((rp.updatedAt||0)>(lp.updatedAt||0)){projects[projects.indexOf(lp)]=rp;if(P===lp)P=rp;changed=true;}}catch(e){}}
      else if(o.kind==='geo'){(chunks[o.gid]||(chunks[o.gid]=[]))[o.i]=o;}});
    Object.keys(chunks).forEach(function(gid){var c=chunks[gid];if(geo[gid]||!c[0]||c.filter(Boolean).length!==c[0].n)return;try{geo[gid]=unpackGeo({mn:c[0].mn,mx:c[0].mx,data:c.map(function(x){return x.data;}).join('')});kvSet('geo:'+gid,geo[gid].buffer.slice(0));changed=true;}catch(e){}});
    remote.ok=true;storageNote();
    projects.forEach(function(p){if(!snap.docs.some(function(d){var o=d.data()||{};return o.kind==='proj'&&o.id===p.id&&(o.updatedAt||0)>=(p.updatedAt||0);})&&!p.example)pushRemote(p);});
    if(changed){openProject(P.id,true);}
  }).catch(function(){remote.col=null;remote.ok=false;storageNote();});
}
function loadLocal(){
  return kvGet('index').then(function(ix){if(!ix)return;ix=JSON.parse(ix);if(ix.lang)lang=ix.lang;
    return Promise.all(ix.ids.map(function(id){return kvGet('proj:'+id);})).then(function(list){list.forEach(function(s){if(s){try{projects.push(JSON.parse(s));}catch(e){}}});
      var gids=[];projects.forEach(function(p){p.shells.forEach(function(s){gids.push(s);});p.parts.forEach(function(q){if(q.mesh)gids.push(q.mesh);});});
      return Promise.all(gids.map(function(s){if(s.gen){geo[s.id]=boxShellGeo.apply(null,s.gen);return null;}return kvGet('geo:'+s.id).then(function(b){if(b)geo[s.id]=new Float32Array(b);});})).then(function(){return ix.cur;});});
  }).catch(function(){});
}
function openProject(id,keepView){
  P=projects.filter(function(p){return p.id===id;})[0]||projects[0];selected=null;fill='full';
  P.shells.forEach(function(s){if(s.gen&&!geo[s.id])geo[s.id]=boxShellGeo.apply(null,s.gen);});
  rebuildInst();buildRuntime();rebuildShell();hist=[];histIdx=-1;syncAll();hist=[snap()];histIdx=0;SK.pid=null;MZ.hidden={};MZ.cam0=0;if(curPage==='sketch')setTimeout(skOpen,0);if(curPage==='meas')setTimeout(mzOpen,0);
  renderProjects();renderShells();renderPoints();refreshUI();if(!keepView)setView('iso');else requestRender();
  var pid=P.id;setTimeout(function(){if(P&&P.id===pid){normAll();autoShow(true);runChecks();snapMounts();refreshUI();}},700);
  kvSet('index',JSON.stringify({ids:projects.map(function(p){return p.id;}),cur:P.id,lang:lang}));
}
/* project file: everything, geometry included, as one JSON */
function projectFile(){var g={};P.shells.forEach(function(s){if(geo[s.id]&&!s.gen)g[s.id]=packGeo(geo[s.id]);});P.parts.forEach(function(q){if(q.mesh&&geo[q.mesh.id])g[q.mesh.id]=packGeo(geo[q.mesh.id]);});
  return new Blob([JSON.stringify({app:'config-studio',v:1,project:P,geo:g})],{type:'application/json'});}
/* bring someone else's saved configurations (and their sketch, as one more configuration) into this project; nothing of ours changes */
function importConfigs(file){file.text().then(function(txt){var o=JSON.parse(txt);if(o.app!=='config-studio'||!o.project)throw new Error('fmt');var src=o.project,who=src.name||file.name,miss={},n=0;
  function adopt(state,name){var st=clone(state),items={};Object.keys(P.work.items).forEach(function(k){items[k]=clone(P.work.items[k]);items[k].on=false;items[k].lock=false;});
    Object.keys(st.items||{}).forEach(function(k){if(items[k])items[k]=st.items[k];else if(st.items[k].on)miss[k]=1;});st.items=items;st.name=name;st.shellId=P.work.shellId;
    P.configs.push({id:uid('c'),name:name,state:st,summary:''});n++;}
  (src.configs||[]).forEach(function(c){adopt(c.state,c.name+' · '+who);});
  if(src.sketch&&src.sketch.items&&Object.keys(src.sketch.items).length){var w={items:{}};Object.keys(src.sketch.items).forEach(function(k){var it=src.sketch.items[k];if(it.on)w.items[k]={on:true,p:it.p.slice(),q:it.q.slice(),lock:true,ext:false,why:null};});adopt(w,t('pageSketch')+' · '+who);}
  touch();renderSaved();toast(t('tCfgIn',n,who));var m=Object.keys(miss).length;if(m)setTimeout(function(){toast(t('tCfgMiss',m));},2600);}).catch(function(){toast(t('tBad')+file.name);});}
function importProjectFile(file){file.text().then(function(s){var o=JSON.parse(s);if(o.app!=='config-studio'||!o.project)throw new Error('fmt');var p=o.project;
  if(projects.some(function(x){return x.id===p.id;}))p.id=uid('p');Object.keys(o.geo||{}).forEach(function(id){geo[id]=unpackGeo(o.geo[id]);saveGeo(id);});
  projects.push(p);openProject(p.id);touch();}).catch(function(){toast(t('tBad')+file.name);});}

/* ================= export ================= */
var dlP=null;
function saveFile(filename,blob,isImage){
  if(!dlP)dlP=(window.claude&&typeof window.claude.use==='function')?withTimeout(window.claude.use('downloads'),8000).catch(function(){return null;}):Promise.resolve(null);
  return dlP.then(function(dl){
    if(dl)return dl.save({filename:filename,data:blob}).catch(function(){if(isImage)preview(blob,filename);});
    var u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();
    if(isImage&&window.claude)preview(blob,filename);setTimeout(function(){if(!isImage)URL.revokeObjectURL(u);},4000);
  });
}
function preview(blob,filename){$('#imgPrev').src=URL.createObjectURL(blob);$('#imgTitle').textContent=filename;$('#imgModal').hidden=false;}
function safeName(n){return String(n||'layout').replace(/[\\/:*?"<>|]+/g,'').trim().replace(/\s+/g,'-').slice(0,50)||'layout';}
function shot(cam,w,h){var keep=renderer.getPixelRatio(),sz=renderer.getSize(new THREE.Vector2());renderer.setPixelRatio(1);renderer.setSize(w,h,false);renderer.render(scene,cam);
  var c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(renderer.domElement,0,0);renderer.setPixelRatio(keep);renderer.setSize(sz.x,sz.y,false);return c;}
function composeSheet(){
  var W=2400,H=1700,M=50,TB=150,g=36,cap=40,b=sceneBounds(),s=b.getSize(new THREE.Vector3()),pad=120;
  var fw0=s.x+pad,sw0=s.z+pad,vh=s.y+pad,k=Math.min((H-2*M-TB-40-cap)/vh,(W-2*M-40-2*g)/(2*fw0+sw0));
  var fw=Math.round(fw0*k),sw=Math.round(sw0*k),ph=Math.round(vh*k),topH=Math.min(Math.round(sw0*k),Math.round(ph*0.45)),isoH=Math.max(200,ph-topH-g-cap),x0=Math.round((W-(2*fw+sw+2*g))/2),y0=M+26+cap;
  var cv=document.createElement('canvas');cv.width=W;cv.height=H;var ctx=cv.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,W,H);
  var keepClear=renderer.getClearColor(new THREE.Color()).clone();renderer.setClearColor(0xffffff,1);gridH.visible=false;
  var oc=new THREE.OrthographicCamera(),pc=new THREE.OrthographicCamera();
  [{t:'3D',x:x0,y:y0,w:fw,h:isoH,v:'iso'},{t:'TOP',x:x0,y:y0+isoH+g+cap,w:fw,h:topH,v:'top'},{t:'FRONT',x:x0+fw+g,y:y0,w:fw,h:ph,v:'front'},{t:'SIDE',x:x0+2*fw+2*g,y:y0,w:sw,h:ph,v:'side'}].forEach(function(p){
    var cam;if(p.v==='iso'){setIso(pc,p.w,p.h,b);cam=pc;}else{setOrtho(oc,p.v,p.w,p.h,b,pad);cam=oc;}
    ctx.drawImage(shot(cam,p.w,p.h),p.x,p.y);ctx.strokeStyle='#b7bcb1';ctx.lineWidth=1.5;ctx.strokeRect(p.x+.5,p.y+.5,p.w-1,p.h-1);
    ctx.fillStyle='#666b63';ctx.font='600 20px "IBM Plex Sans Hebrew", "Heebo", Arial, sans-serif';ctx.textAlign='left';ctx.fillText(p.t,p.x,p.y-12);});
  renderer.setClearColor(keepClear,1);gridH.visible=true;requestRender();
  ctx.strokeStyle='#1b1c1a';ctx.lineWidth=3;ctx.strokeRect(M,M,W-2*M,H-2*M);var ty=H-M-TB;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(M,ty);ctx.lineTo(W-M,ty);ctx.stroke();
  var c=checks,off=c.cog?Math.hypot(c.cog[0]-c.ref[0],c.cog[2]-c.ref[1]):0;
  var cells=[[t('project'),P.name,3],[t('cfg'),P.work.name+(curShell()?' · '+curShell().name:''),3.4],[t('placed'),c.placed+' / '+INST.length,1.5],[t('mass'),c.mass.toFixed(2)+' kg',1.6],
    [t('sheetCog'),c.cog?fmt(off)+' mm · '+t('height')+' '+fmt(c.cog[1])+' mm':'—',3.4],[t('sheetChecks'),c.pairs.length+' '+t('collisions')+' · '+c.outs.length+' '+t('outside')+' · '+c.rules.length+' '+t('cRules'),4],[t('date'),new Date().toISOString().slice(0,10),1.7]];
  var tot=cells.reduce(function(a,x){return a+x[2];},0),cx=M,rtl=lang==='he';
  cells.forEach(function(cl,i){var cw=(W-2*M)*cl[2]/tot;if(i){ctx.beginPath();ctx.moveTo(cx,ty);ctx.lineTo(cx,H-M);ctx.stroke();}
    ctx.textAlign=rtl?'right':'left';var tx=rtl?cx+cw-18:cx+18;ctx.direction=rtl?'rtl':'ltr';
    ctx.fillStyle='#666b63';ctx.font='600 17px "Heebo", Arial, sans-serif';ctx.fillText(cl[0],tx,ty+38);
    ctx.fillStyle='#1b1c1a';var fs=30;ctx.font='600 '+fs+'px "Heebo", Arial, sans-serif';while(ctx.measureText(cl[1]).width>cw-36&&fs>13){fs--;ctx.font='600 '+fs+'px "Heebo", Arial, sans-serif';}
    ctx.fillText(cl[1],tx,ty+92);cx+=cw;});
  return cv;
}
function exportPng(){runChecks();var cv=composeSheet();cv.toBlob(function(b){saveFile(safeName(P.name)+'-'+safeName(P.work.name)+'.png',b,true);},'image/png');}


/* ================= help ================= */
var HELP={
he:[
 ['סדר עבודה מומלץ','ol',['פתח פרויקט חדש ותן לו שם.','מלא את טבלת הרכיבים: הקלדה ישירה, ייבוא Excel/CSV, או הדבקה מ-Google Sheets.','העלה מעטפת חיצונית ומודלים של רכיבים, אם יש.','הגדר נקודת ייחוס לאיזון וסטייה מותרת.','שייך כללים לרכיבים מתוך בנק הכללים.','גרור רכיבים למקומם או לחץ "סידור אוטומטי", ותקן לפי לוח הבדיקות.','שמור כל חלופה כקונפיגורציה, וייצא גיליון PNG למצגת.']],
 ['קבצים נתמכים','ul',['תלת-ממד: STL, OBJ, STEP (‎.step / .stp).','X_T (Parasolid) לא נתמך. ייצא מתוכנת ה-CAD ל-STEP או STL.','טבלה: ‎.xlsx, .xls, .csv, .tsv, או הדבקה ישירה מגיליון.','קובץ פרויקט: ‎.json שנשמר מהאתר הזה בלבד.','אפשר לגרור כמה קבצים יחד לכל מקום בדף.']],
 ['טבלת רכיבים','ul',['מידות במ"מ, מסה בק"ג. X = אורך, Y = גובה, Z = רוחב.','שורת הכותרות בקובץ חייבת להתאים לתבנית. הורד אותה מ"הורד תבנית Excel".','"כמות" יוצרת כמה יחידות זהות של אותו רכיב.','"מסה ריק" מיועדת לרכיב שהמסה שלו משתנה, כמו מיכל.','"מקור הנתון": כתוב אם המספר מדוד, מדף יצרן או הערכה. הכלי לא יודע להבחין, והתוצאות טובות רק כמו הנתונים.','שינוי מזהה של רכיב מנתק כללים של רכיבים אחרים שכיוונו אליו. בדוק אותם אחרי שינוי.']],
 ['קבצי תלת-ממד','ul',['לכל קובץ בוחרים אם הוא מעטפת או מודל של רכיב. ההתאמה לרכיב מנוחשת משם הקובץ, אז כדאי לתת לקובץ את שם הרכיב.','בדוק יחידות וציר עליון. אם המודל ענק, זעיר או שוכב על הצד, תקן בהגדרות המעטפת.','מודל של רכיב מחליף את המידות שלו בטבלה במידות התיבה החוסמת של הקובץ.','סוג המודל: "חלול" למעטפת עם דפנות ועובי, "מלא" לגוף אטום. הכלי מנחש, ואם בדיקת "מחוץ למעטפת" נראית שגויה, החלף את הסוג.','STEP נטען לאט יותר (עד כחצי דקה בפעם הראשונה).']],
 ['שלד מרכזי','ul',['במוצר שבנוי סביב שלד (למשל מסגרת רחפן), העלה את השלד כמודל ובהגדרות שלו בחר "שלד מרכזי". אז רכיב מחוץ לשלד לא מסומן כבעיה, ורק רכיב שחודר לחומר של השלד נחשב התנגשות.','בדיקת החדירה דוגמת נקודות ברשת בתוך כל רכיב, אז צינור דק של השלד שעובר בין הנקודות עלול לא להיתפס.','"משקל המודל" נכנס לחישוב מרכז הכובד, במרכז פני השטח של המודל. אם השלד מופיע גם כשורה בטבלת הרכיבים, תן לו משקל רק באחד המקומות.','לחיבור רכיב לשלד: סמן נקודה על השלד ("סמן נקודה") ובחר אותה כיעד בחיבור, למשל צמוד או מתחת.','אם השלד מופיע גם כשורה בטבלה, בחר אותה ב"שורת השלד בטבלה". השורה לא תוצב כקופסה נוספת, המשקל שלה ישמש כמשקל המודל (אם לא הוזן אחר), וחיבור אליה הולך לנקודה שסימנת על השלד או למרכז השלד.']],
 ['נקודות על המודל','ul',['"סמן נקודה" ואז לחיצה על המודל יוצרת נקודה שאפשר לכוון אליה כללים.','נקודה שייכת למעטפת שעליה סומנה. שינוי יחידות, סיבוב או גובה של המעטפת לא מזיז אותה, וצריך לסמן מחדש.']],
 ['נקודת ייחוס ואיזון','ul',['מרכז הכובד נמדד כמרחק אופקי מנקודת הייחוס: ציר גלגלים, מרכז רוטורים, מרכז בסיס וכדומה.','אפשר להזין X ו-Z ידנית, או לתת לרכיב את הכלל "מגדיר נקודת ייחוס" ואז הנקודה נלקחת ממיקומו.','הסטייה המותרת היא החלטה שלך. הכלי לא יודע מה נכון למוצר שלך.','המתג "מלא / ריק" מראה כמה מרכז הכובד זז כשהמסה המשתנה מתרוקנת.']],
 ['בנק הכללים','ul',['כלל הוא דרישת מיקום לרכיב. חלק נבדקים אוטומטית וחלק מסומנים "לבדיקה ידנית".','כללי "קרוב ל" ו"רחוק מ" צריכים יעד: רכיב, נקודה או קטגוריה. בלי יעד הכלל לא נבדק.','אפשר להוסיף כלל משלך ולבחור איך הוא ייבדק.','בטבלה כותבים כללים כקוד, למשל ‎low; far:battery:30‎. רשימת הקודים בגיליון השני של התבנית.','כללים יכולים לסתור זה את זה. הפרה בלוח הבדיקות היא מידע לשיקול דעת, לא בהכרח טעות.']],
 ['חיבורים','ul',['קו חיבור יוצא מדופן הרכיב ולא ממרכזו, ואורך כבל נמדד מדופן לדופן. כשמסמנים נקודת חיבור, הקו יוצא ממנה.','"הצמד חיבורים" מזיז כל רכיב שהחיבור שלו חורג עד שהחיבור מתקיים: צמוד נצמד, מעל יושב על היעד, בתוך נכנס לקופסה, כבל ארוך מדי מתקרב. רכיב נעול לא זז. חיבור חדש מהמפה מוצמד מיד. אחרי ההצמדה כדאי לבדוק התנגשויות.','הכלל link מחבר רכיב לרכיב אחר, לקטגוריה או לנקודה על המודל. בטבלה: link:<יעד>:<אורך מרבי>:<סוג>, למשל link:gnss_hrtk_f9p:300:data.','סוג: data (כחול), power (כתום), water (טורקיז). בלי סוג, החיבור נחשב data.','שרשרת נבנית מכמה כללים: מחשב → GPS בשורה של המחשב, GPS → רכיב אחר בשורה של ה-GPS.','האורך הוא קו ישר בין מרכזי הרכיבים. כבל אמיתי עובר מסביב לרכיבים ויוצא ממחבר, אז תן מרווח באורך המרבי.','קו מקווקו אדום = ארוך מהמותר. בחירת רכיב מדגישה את החיבורים שלו ומציגה את האורך שלהם.','אם ליעד יש כמה יחידות (למשל 6 מנועים), החיבור הולך ליחידה הקרובה ביותר.']],
 ['שני סוגי חיבור','ul',['מכני = איפה הרכיב יושב. בוחרים צד: בדיוק על הנקודה (התחתית של הרכיב, או נקודת החיבור שלו, יושבת על הנקודה), מעל (יושב על היעד), מתחת (תלוי מתחתיו), לצד (נוגע בדופן) או בתוך. הרכיב קופץ מיד למקום, נשאר שם וזז יחד עם היעד.','נתונים, חשמל, מים ואחר = כבל. הוא לא מזיז שום רכיב: רק מצייר קו ובודק שהאורך לא עובר את המגבלה. "קשיח" = קו ישר שאסור לו לעבור דרך רכיב. "דרך נקודה" = מסלול הכבל עובר דרך נקודה שבחרת, למשל תפס על הזרוע.','רכיב שחוזר כמה פעמים (למשל 6 מנועים) על 6 נקודות עם אותו שם: כל עותק יושב על נקודה אחרת לפי הסדר.']],
 ['גרף חיבורים','ul',['העמוד "גרף חיבורים" מציג כל רכיב ככרטיס. בצד ימין של כל כרטיס יש נקודה צבעונית לכל סוג חיבור: נתונים, חשמל, מים, מכני, אחר. גוררים ממנה אל כרטיס אחר כדי ליצור חיבור מהסוג הזה.','שחרור על שורת "נקודת חיבור" בכרטיס היעד מחבר בדיוק לנקודה הזאת. כרטיס המודל או השלד מציג את הנקודות שסומנו עליו, וגם את מרכז השלד.','חיבור מכני חדש נוצר כ"צמוד", וכל השאר ככבל. לחיצה על חוט פותחת עריכה של סוג, אופן, מגבלה ונקודות, ושם גם מוחקים.','רכיב עם כמה עותקים מוצג ככרטיס אחד עם ×n. הכפתור ⇉ פורס אותו לכרטיס לכל עותק. חוט מעותק לעותק קובע איזה עותק מתחבר לאיזה, והשאר נשארים על "אוטומטי".','"+ נקודת חיבור" בכרטיס פותח את התלת-ממד לסימון, ואחרי הלחיצה על הרכיב חוזרים לגרף.','מיקום הכרטיסים נשמר עם הפרויקט. "סדר את הגרף" מסדר מחדש: רכיבים שאחרים מתחברים אליהם נמצאים בצד ימין.']],
 ['חלון רכיב','ul',['רכיב עם כמה עותקים (כמות > 1): כשלרכיב ולמה שהוא מחובר אליו יש אותו מספר עותקים, עותק 1 מתחבר לעותק 1 של היעד, עותק 2 לעותק 2 וכן הלאה. גם 6 נקודות עם אותו שם על השלד נחשבות 6 יעדים לפי סדר הסימון. אחרת כל עותק מתחבר ליעד הקרוב אליו. בחלון הרכיב אפשר לקבוע לכל עותק את היעד שלו.','"תבנית לעותקים" בחלון הרכיב מסדר את כל העותקים סביב ציר (של נקודת הייחוס, מרכז המודל או רכיב אחר) במרווחים שווים, או בשורה. רכיבים שמחוברים לעותקים זזים איתם.','לחיצה כפולה על רכיב ברשימת הרכיבים (או "פרטי הרכיב והחיבורים" בכרטיס הרכיב) פותחת חלון עם כל הערכים שלו, הכללים בקוד, וכל החיבורים ממנו ואליו.','בחלון אפשר לשנות סוג, אופן ומגבלה של כל חיבור, למחוק חיבור, ולהצמיד חיבור חורג.']],
 ['מפת חיבורים','ul',['הכפתור "מפת חיבורים" למעלה פותח עמוד שמראה מה מתחבר למה ובאיזה סדר. אפשר לשמור קישור ישיר אליו (‎#map בסוף הכתובת).','כל סוג חיבור הוא מערכת נפרדת עם עץ משלה. העץ מתחיל ברכיב עם הכי הרבה חיבורים, ואפשר לבחור רכיב התחלה אחר.','לחיצה על רכיב בוחרת אותו. ✕ מוחק חיבור, והטופס בתחתית מוסיף חיבור חדש.','אופן החיבור: כבל או צינור (נבדק אורך), צמוד (נבדק מרווח, ברירת מחדל 2 מ"מ), מעל או מתחת (הרכיב יושב על השני, חופף לו במבט מלמעלה, והמרווח האנכי עד 5 מ"מ כברירת מחדל).','נקודת חיבור על רכיב: "סמן בתלת-ממד" בטופס, ואז לחיצה על הרכיב במקום של המחבר. הנקודה זזה ומסתובבת יחד עם הרכיב, והחיבור נמדד ממנה במקום ממרכז הרכיב.','בטבלה: link:<יעד>:<מגבלה>:<סוג>:<אופן>:<נקודה שלי>:<נקודה ביעד>:<נקודת מעבר>, למשל link:frame:2:mech:touch.','אופנים נוספים: צינור קשיח (קו ישר בלי רכיב באמצע), דרך נקודה (האורך נמדד דרך נקודת מעבר, למשל מאטם), לצד (באותו גובה, עד 5 מ"מ), על אותו ציר (הסטייה מהציר עד 2 מ"מ). רדיוס כיפוף של צינור גמיש לא נבדק.','אופן "בתוך": הרכיב חייב להיות כולו בתוך רכיב אחר (למשל לוחות בתוך קופסת אלקטרוניקה). המגבלה היא מרווח מינימלי מהדופן, 0 כברירת מחדל. בין רכיב לרכיב שמכיל אותו לא נספרת התנגשות, והתוכן זז יחד עם הקופסה. הבדיקה לפי התיבה החוסמת, אז עובי הדופן לא נלקח בחשבון.','"אכוף חיבורים" (מופעל): אי אפשר לגרור, לסובב או להקליד מיקום שמפר חיבור. החלק נעצר בגבול. רכיבים שמחוברים צמוד, מעל, מתחת או על אותו ציר זזים יחד. Alt בזמן גרירה עוקף.']],
 ['הזזה ותצוגה','ul',['גרירת רכיב מזיזה אותו במישור המבט. Shift+גרירה מזיזה למעלה ולמטה.','R מסובב 90° סביב הציר האנכי, Shift+R סביב X. Del מחזיר לרשימה. Ctrl+Z מבטל.','"מגנט" מצמיד לדפנות ולרכיבים שכנים. Alt בזמן גרירה מבטל אותו זמנית.','"נעל" מקבע רכיב, והסידור האוטומטי לא יזיז אותו.','אדום = התנגשות, כתום = מחוץ למעטפת, כחול = הפרת כלל.']],
 ['סידור אוטומטי','ul',['מציב כל רכיב שאינו נעול לפי הכללים שלו, ושומר על מרכז הכובד קרוב לנקודת הייחוס.','זו הצעת פתיחה ולא פתרון מיטבי. הוא מחפש ברשת של מיקומים ולא בודק כל אפשרות.','הוא מבטל את הסידור הנוכחי של רכיבים לא נעולים. Ctrl+Z מחזיר.','רכיב שמגדיר נקודת ייחוס לא מוזז. הצב אותו ידנית קודם.']],
 ['קירובים שכדאי להכיר','ul',['התנגשות נבדקת לפי התיבה החוסמת של הרכיב (לגליל יש בדיקה עגולה), לא לפי הצורה המדויקת.','המסה של כל רכיב מחושבת כאילו היא במרכז התיבה שלו.','כבלים, צנרת, ברגים ומשקל המעטפת עצמה לא נכללים, אלא אם תוסיף אותם כרכיבים.','הספים של "נמוך" ו"גבוה" הם שליש תחתון ושליש עליון. זו בחירה של הכלי ולא תקן.','הכלי לא בודק חום, חוזק, אטימות או חיווט. הוא עוזר לבחון סידור, ולא מחליף בדיקה הנדסית.']],
 ['שמירה וגיבוי','ul',['השינויים נשמרים אוטומטית. שורת המצב בכרטיס הפרויקט אומרת איפה.','"שמור קובץ פרויקט" יוצר קובץ אחד עם הכול, כולל המודלים. השתמש בו לגיבוי ולמעבר בין מחשבים.','ניקוי נתוני הגלישה בדפדפן מוחק פרויקטים שנשמרו רק בו. גבה לפני כן.','"קונפיגורציות שמורות" הן חלופות סידור בתוך אותו פרויקט. שמירה באותו שם מחליפה את הקודמת.']]
],
en:[
 ['Suggested workflow','ol',['Start a new project and name it.','Fill the parts table: type it in, import Excel/CSV, or paste from Google Sheets.','Add an outer shell and part models, if you have them.','Set the balance reference point and the allowed offset.','Assign rules to parts from the rule bank.','Drag parts into place or press "Auto-arrange", then fix what the checks panel reports.','Save each alternative as a configuration and export a PNG sheet for your deck.']],
 ['Supported files','ul',['3D: STL, OBJ, STEP (.step / .stp).','X_T (Parasolid) is not supported. Export to STEP or STL from your CAD program.','Table: .xlsx, .xls, .csv, .tsv, or a direct paste from a sheet.','Project file: a .json saved from this site only.','You can drop several files at once anywhere on the page.']],
 ['Parts table','ul',['Sizes in mm, mass in kg. X = length, Y = height, Z = width.','The header row of your file must match the template. Get it from "Download Excel template".','"Qty" creates several identical units of one part.','"Empty mass" is for a part whose mass changes, such as a tank.','"Source": note whether a number is measured, from a datasheet, or an estimate. The tool cannot tell, and results are only as good as the data.','Changing a part ID breaks rules on other parts that targeted it. Check them afterwards.']],
 ['3D files','ul',['For each file choose shell or part model. The part match is guessed from the file name, so name the file after the part.','Check units and up axis. If the model is huge, tiny or lying on its side, fix it in the shell settings.','A part model replaces that part\'s table size with the bounding box of the file.','Model type: "Hollow" for a shell with wall thickness, "Solid" for a closed body. The tool guesses; if "outside shell" looks wrong, switch the type.','STEP loads more slowly (up to about half a minute the first time).']],
 ['Central frame','ul',['For a product built around a frame (e.g. a drone frame), add the frame as a model and set its role to "Central frame". Parts outside it are then fine, and only a part that cuts into the frame material counts as a collision.','The cut-in test samples a grid of points inside each part, so a thin frame tube passing between those points can be missed.','"Model mass" is added to the centre of gravity at the centre of the model surface. If the frame is also a row in the parts table, give it mass in only one place.','To join a part to the frame: mark a point on the frame ("Mark a point") and pick it as the target of a connection, e.g. touching or below.','If the frame is also a row in the parts table, choose it in "Frame row in the table". That row is not placed as an extra box, its mass is used as the model mass (unless you typed another), and a connection to it goes to a point marked on the frame or to the frame centre.']],
 ['Points on the model','ul',['"Mark a point", then a click on the model, creates a point that rules can target.','A point belongs to the shell it was marked on. Changing that shell\'s units, turn or height does not move it; mark it again.']],
 ['Reference point and balance','ul',['The centre of gravity is measured as a horizontal distance from the reference point: wheel axle, rotor centre, base centre and so on.','Type X and Z by hand, or give a part the rule "Defines the reference point" and the point follows that part.','The allowed offset is your decision. The tool does not know what is right for your product.','The "Full / Empty" switch shows how far the centre of gravity moves as the variable mass empties.']],
 ['Rule bank','ul',['A rule is a placement demand on a part. Some are checked automatically, others are marked "check by hand".','"Close to" and "Away from" rules need a target: a part, a point or a category. Without one the rule is not checked.','You can add your own rule and choose how it is checked.','In the table, rules are written as codes, e.g. low; far:battery:30. The codes are listed on the second sheet of the template.','Rules can contradict each other. A violation in the checks panel is information for your judgement, not always a mistake.']],
 ['Connections','ul',['A connection line leaves from the part\'s side, not its centre, and cable length is measured side to side. With a marked port it leaves from the port.','"Snap connections" moves each part whose connection fails until it is met: touching closes the gap, above sits on the target, inside moves into the box, a too-long cable moves closer. Locked parts stay. A new link from the map snaps at once. Check collisions afterwards.','The link rule connects a part to another part, a category or a point on the model. In the table: link:<target>:<max length>:<type>, e.g. link:gnss_hrtk_f9p:300:data.','Type: data (blue), power (orange), water (teal). Without a type the link counts as data.','A chain is built from several rules: computer → GPS in the computer row, GPS → another part in the GPS row.','Length is the straight line between part centres. A real cable leaves from a connector and runs around parts, so leave margin in the maximum.','Dashed red line = longer than allowed. Selecting a part highlights its connections and shows their lengths.','If the target has several units (for example 6 motors), the link goes to the nearest one.']],
 ['Two kinds of connection','ul',['Mechanical = where the part sits. Pick a side: exactly on the point (the part\'s bottom, or its port, sits on the point), on top (sits on the target), below (hangs under it), beside (touches its side) or inside. The part jumps there at once, stays, and moves with the target.','Data, power, water and other = a cable. It never moves a part: it only draws a line and checks the length against the limit. "Rigid" = a straight line that may not pass through a part. "Through a point" = the cable route passes a point you chose, e.g. a clip on the arm.','A part that repeats (e.g. 6 motors) on 6 points with the same name: each copy sits on a different point, in order.']],
 ['Connection graph','ul',['The "Connection graph" page shows each part as a card. On the right of each card is a coloured dot for each connection type: data, power, water, mechanical, other. Drag from it to another card to make a connection of that type.','Dropping on a port row of the target card connects to exactly that port. The model or frame card lists the points marked on it, and the frame centre.','A new mechanical connection starts as "touching", the others as a cable. Click a wire to edit its type, mode, limit and ports, or delete it.','A part with several copies shows as one card with ×n. The ⇉ button expands it into a card per copy. A wire from copy to copy sets which copy goes to which; the rest stay on "auto".','"+ Port" on a card opens the 3D view to mark it, and after the click on the part you come back to the graph.','Card positions are saved with the project. "Tidy the graph" lays them out again, with the parts others plug into on the right.']],
 ['Part window','ul',['A part with several copies (qty > 1): when the part and its target have the same number of copies, copy 1 links to copy 1 of the target, copy 2 to copy 2 and so on. Six points with the same name on the frame count as six targets in the order they were marked. Otherwise each copy links to its nearest target. In the part window you can set each copy\'s target.','"Pattern for the copies" in the part window lays all copies around an axis (of the reference point, the model centre or another part) at equal angles, or in a row. Parts fixed to the copies move with them.','Double-click a part in the parts list (or "Part details and connections" in the part card) to open all its values, its rule codes, and every connection from and to it.','There you can change each connection\'s type, mode and limit, delete it, or snap a failing one.']],
 ['Connection map','ul',['The "Connection map" button at the top opens a page that shows what connects to what and in which order. You can bookmark it (#map at the end of the address).','Each connection type is its own system with its own tree. The tree starts at the part with the most links; you can pick another start.','Clicking a part selects it. ✕ deletes a connection, and the form at the bottom adds one.','How it connects: cable or hose (length is checked), touching (gap is checked, default 2 mm), above or below (one part sits on the other, overlapping seen from above, vertical gap up to 5 mm by default).','A port on a part: "Mark in 3D" in the form, then click the part where the connector is. The port moves and turns with the part, and the link is measured from it instead of from the part centre.','In the table: link:<target>:<limit>:<type>:<how>:<my port>:<target port>:<waypoint>, e.g. link:frame:2:mech:touch.','More modes: rigid (straight line with no part in the way), through a point (length measured via a waypoint such as a cable gland), beside (same height, up to 5 mm), same axis (off-axis up to 2 mm). The bend radius of a flexible hose is not checked.','"Inside": the part must sit wholly inside another part (e.g. boards inside an electronics box). The limit is the minimum clearance from the walls, 0 by default. A part and its container do not count as colliding, and the contents move with the box. Checked on bounding boxes, so wall thickness is ignored.','"Enforce connections" (on): you cannot drag, turn or type a position that breaks a connection; the part stops at the limit. Parts joined touching, above, below or on the same axis move together. Hold Alt while dragging to override.']],
 ['Moving and viewing','ul',['Dragging moves a part in the view plane. Shift-drag moves it up and down.','R turns 90° about the vertical axis, Shift+R about X. Del sends it back to the list. Ctrl+Z undoes.','"Magnet" snaps to walls and neighbouring parts. Hold Alt while dragging to switch it off.','"Lock" pins a part, and auto-arrange will not move it.','Red = collision, orange = outside the shell, blue = rule violation.']],
 ['Auto-arrange','ul',['Places every unlocked part by its rules and keeps the centre of gravity near the reference point.','It is a starting proposal, not an optimum. It searches a grid of positions and does not try everything.','It discards the current positions of unlocked parts. Ctrl+Z brings them back.','A part that defines the reference point is not moved. Place it by hand first.']],
 ['Approximations to know','ul',['Collisions use each part\'s bounding box (cylinders get a round check), not the exact shape.','Each part\'s mass is treated as sitting at the centre of its box.','Cables, piping, fasteners and the weight of the shell itself are not included unless you add them as parts.','The "low" and "high" thresholds are the bottom and top third. That is the tool\'s choice, not a standard.','The tool does not check heat, strength, sealing or wiring. It helps you study a layout and does not replace engineering review.']],
 ['Saving and backup','ul',['Changes are saved automatically. The status line in the project card says where.','"Save project file" writes one file with everything, models included. Use it for backup and to move between computers.','Clearing browsing data deletes projects that were saved only in the browser. Back up first.','"Saved configurations" are layout alternatives inside one project. Saving under the same name replaces the earlier one.']]
]};
function renderHelp(){var box=$('#helpBody');box.textContent='';HELP[lang].forEach(function(sec){box.appendChild(el('h3','',sec[0]));var l=el(sec[1]);sec[2].forEach(function(x){l.appendChild(el('li','',x));});box.appendChild(l);});}

/* ================= wiring ================= */
function bind(){
  $('#segLang').onclick=function(e){var v=e.target.dataset.v;if(!v)return;lang=v;applyLang();renderProjects();renderShells();refreshUI();storageNote();if(!$('#tableModal').hidden)renderGrid();if(!$('#drawer').hidden)renderDrawer();if(!$('#helpModal').hidden)renderHelp();persist();};
  $('#selProject').onchange=function(){persist();openProject($('#selProject').value);};
  $('#projName').onchange=function(){P.name=$('#projName').value.trim()||P.name;P.example=false;renderProjects();touch();};
  ['refLabel','refX','refZ','tol'].forEach(function(id){$('#'+id).onchange=function(){P.ref.label=$('#refLabel').value;P.ref.x=num($('#refX').value,0);P.ref.z=num($('#refZ').value,0);P.tol=Math.max(0,num($('#tol').value,10));runChecks();refreshUI();requestRender();touch();};});
  $('#btnNewProj').onclick=function(){persist();var p=freshProject(t('project')+' '+(projects.length+1));projects.push(p);openProject(p.id);touch();$('#projName').focus();$('#projName').select();};
  $('#btnDelProj').onclick=function(){confirmBox(t('qDelProj',P.name),function(){var id=P.id;projects=projects.filter(function(p){return p.id!==id;});kvDel('proj:'+id);if(remote.col)remote.col.doc('proj_'+id).delete().catch(function(){});
    if(!projects.length)projects.push(exampleProject());openProject(projects[0].id);persist();});};
  $('#btnExportProj').onclick=function(){saveFile(safeName(P.name)+'.json',projectFile(),false).then(function(){toast(t('tSaved'));});};
  $('#btnImportProj').onclick=function(){$('#projFile').click();};$('#projFile').onchange=function(e){if(e.target.files[0])importProjectFile(e.target.files[0]);e.target.value='';};
  var drop=$('#drop');drop.onclick=function(){$('#cadFile').click();};drop.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();$('#cadFile').click();}};
  $('#cadFile').onchange=function(e){addCadFiles(e.target.files);e.target.value='';};
  ['dragenter','dragover'].forEach(function(n){window.addEventListener(n,function(e){e.preventDefault();drop.classList.add('over');});});
  ['dragleave','drop'].forEach(function(n){window.addEventListener(n,function(e){e.preventDefault();drop.classList.remove('over');});});
  window.addEventListener('drop',function(e){if(e.dataTransfer&&e.dataTransfer.files.length){var fs=e.dataTransfer.files,f0=fs[0].name;
    if(/\.(xlsx|xls|csv|tsv)$/i.test(f0))importTable(fs[0]);else if(/\.json$/i.test(f0))importProjectFile(fs[0]);else addCadFiles(fs);}});
  $('#btnFileGo').onclick=commitFiles;$('#btnFileCancel').onclick=function(){pending=[];$('#fileModal').hidden=true;};
  ['shName','shUnit','shUp','shTurn','shUnder','shKind','shRole','shMass','shPart'].forEach(function(id){$('#'+id).onchange=function(){var S=curShell();if(!S)return;var wasF=S.role==='frame';S.name=$('#shName').value||S.name;S.unit=$('#shUnit').value;S.up=$('#shUp').value;S.turn=$('#shTurn').value;S.under=num($('#shUnder').value,0);S.kind=$('#shKind').value;S.role=$('#shRole').value;S.mass=Math.max(0,num($('#shMass').value,0));if(id==='shPart')S.part=$('#shPart').value;else if(S.role==='frame'&&!wasF&&!S.part)S.part=guessFramePart();
    rebuildInst();buildRuntime();rebuildShell();syncAll();refreshUI();renderShells();setView(ui.view);touch();};});
  $('#btnShDel').onclick=function(){var S=curShell();if(!S)return;P.shells=P.shells.filter(function(x){return x!==S;});kvDel('geo:'+S.id);delete geo[S.id];P.work.shellId=P.shells[0]?P.shells[0].id:null;rebuildShell();syncAll();commit();renderShells();};
  $('#btnTable').onclick=function(){renderGrid();$('#tableModal').hidden=false;};$('#btnTableDone').onclick=function(){$('#tableModal').hidden=true;};
  $('#btnAddRow').onclick=function(){P.parts.push(newPart({name:t('parts')+' '+(P.parts.length+1)}));partsChanged();renderGrid();};
  $('#btnTpl').onclick=function(){saveFile('config-studio-template.xlsx',templateBlob(),false);};$('#btnTableOut').onclick=function(){if(!P.parts.length){toast(t('tNoRows'));return;}saveFile(safeName(P.name)+'-parts.xlsx',tableBlob(),false);};
  $('#btnImportTable').onclick=function(){$('#tableFile').click();};$('#tableFile').onchange=function(e){if(e.target.files[0])importTable(e.target.files[0]);e.target.value='';};
  $('#btnPaste').onclick=function(){$('#pasteBox').hidden=!$('#pasteBox').hidden;};
  $('#btnPasteGo').onclick=function(){var rows=$('#pasteArea').value.split(/\r?\n/).filter(function(l){return l.trim();}).map(function(l){return l.split(l.indexOf('\t')>=0?'\t':',');});addRows(rowsToParts(rows),$('#pasteReplace').checked);$('#pasteArea').value='';};
  $('#btnExample').onclick=function(){persist();var ex=projects.filter(function(p){return p.example;})[0];if(!ex){ex=exampleProject();projects.push(ex);}openProject(ex.id);if(!ex.configs.length&&onList().length<=2)autoArrangeQuiet();persist();};
  $('#btnHelp').onclick=function(){renderHelp();$('#helpModal').hidden=false;};$('#helpClose').onclick=function(){$('#helpModal').hidden=true;};
  $('#btnPoint').onclick=function(){setPick(!pickMode);};
  $('#btnBank').onclick=function(){openDrawer(null);};$('#drawerClose').onclick=function(){$('#drawer').hidden=true;};
  $('#nrAdd').onclick=function(){var n=$('#nrName').value.trim();if(!n)return;var base=$('#nrBase').value,id=slug(n).slice(0,14)||uid('r');while(ruleDef(id))id+='x';
    var d={id:id,base:base,custom:true,n:[n,n],d:[$('#nrDesc').value.trim(),$('#nrDesc').value.trim()]};if(base==='near'||base==='far'||base==='link')d.tg=1;if(['near','far','center','wall','clear','link'].indexOf(base)>=0)d.ds=num($('#nrDist').value,20);
    P.customRules.push(d);$('#nrName').value='';$('#nrDesc').value='';rulesChanged();};
  $('#segView').onclick=function(e){if(e.target.dataset.v)setView(e.target.dataset.v);};
  $('#segShell').onclick=function(e){if(e.target.dataset.v){ui.shell=e.target.dataset.v;applyShellMode();refreshUI();}};
  $('#segMode').onclick=function(e){if(e.target.dataset.v){ui.mode=e.target.dataset.v;syncAll();refreshUI();}};
  $('#segFill').onclick=function(e){if(e.target.dataset.v){fill=e.target.dataset.v;runChecks();refreshUI();requestRender();}};
  $('#togLabels').onclick=function(){ui.labels=!ui.labels;refreshUI();requestRender();};
  [['togPts','pts'],['togLtags','ltags'],['togMarks','marks'],['togFloor','floor']].forEach(function(x){$('#'+x[0]).onclick=function(){ui[x[1]]=!ui[x[1]];if(x[1]==='marks')runChecks();refreshUI();};});
  $('#btnEye').onclick=function(e){e.stopPropagation();var m=$('#hudMenu');m.hidden=!m.hidden;$('#btnEye').setAttribute('aria-expanded',String(!m.hidden));};
  $('#hudMenu').addEventListener('click',function(e){e.stopPropagation();});document.addEventListener('pointerdown',function(e){var m=$('#hudMenu');if(!m.hidden&&!e.target.closest('.hwrap')){m.hidden=true;$('#btnEye').setAttribute('aria-expanded','false');}});
  $('#btnHideAll').onclick=function(){var any=ui.pts||ui.labels||ui.links||ui.ltags||ui.marks||ui.floor;['pts','labels','links','ltags','marks','floor'].forEach(function(k){ui[k]=!any;});runChecks();refreshUI();};
  $('#btnCatAll').onclick=function(){PREF.cat=PREF.cat||{};var cs=cats(),any=cs.some(function(c){return !PREF.cat[c];});cs.forEach(function(c){PREF.cat[c]=any;});savePref();renderTray();};
  initFolds();skBind();$('#togGrid').onclick=function(){ui.grid=!ui.grid;refreshUI();};$('#togMagnet').onclick=function(){ui.magnet=!ui.magnet;refreshUI();};document.querySelectorAll('#segPage button').forEach(function(b){b.onclick=function(){showPage(b.dataset.v);};});document.querySelectorAll('#segMapKind button').forEach(function(b){b.onclick=function(){mapKind=b.dataset.v;renderMap();};});$('#mfAdd').onclick=addMapLink;$('#mfFrom').onchange=renderMapForm;$('#mfKind').onchange=renderMapForm;$('#mfTo').onchange=renderMapForm;$('#mfPickA').onclick=function(){mapPick('a');};$('#mfPickB').onclick=function(){mapPick('b');};$('#mfMode').onchange=function(){var m=$('#mfMode').value;$('#mfMax').value='';$('#mfMax').placeholder=String(linkMax({m:m}));$('#mfWayL').hidden=m!=='via';};window.addEventListener('hashchange',function(){showPage(location.hash==='#map'?'map':location.hash==='#graph'?'graph':location.hash==='#sketch'?'sketch':location.hash==='#measure'?'meas':'3d');});gBind();
    $('#pmClose').onclick=function(){$('#partModal').hidden=true;};$('#btnSnap').onclick=function(){snapAll(null);};
  $('#togOnly').onclick=function(){ui.onlyLinked=!ui.onlyLinked;refreshUI();toast(ui.onlyLinked?t('tOnlyOn'):t('tOnlyOff'));if(ui.onlyLinked)autoShow(true);runChecks();snapMounts();refreshUI();};
  $('#togEnforce').onclick=function(){ui.enforce=!ui.enforce;refreshUI();toast(ui.enforce?t('tEnfOn'):t('tEnfOff'));};
  $('#togLinks').onclick=function(){ui.links=!ui.links;runChecks();refreshUI();requestRender();};
  $('#btnUndo').onclick=undo;$('#btnRedo').onclick=redo;$('#btnAuto').onclick=autoArrange;$('#btnPng').onclick=function(){prOpen(curPage==='sketch'?'sketch':'work');};
  $('#btnCfgIn').onclick=function(){$('#cfgFile').click();};$('#cfgFile').onchange=function(){var f=$('#cfgFile').files[0];$('#cfgFile').value='';if(f)importConfigs(f);};
  $('#btnSave').onclick=function(){var n=$('#cfgName').value.trim()||P.work.name;P.work.name=n;var ex=P.configs.filter(function(c){return c.name===n;})[0],st=clone(P.work);
    if(ex){ex.state=st;ex.summary=summary();ex.updatedAt=Date.now();}else P.configs.push({id:uid('c'),name:n,state:st,summary:summary(),updatedAt:Date.now()});touch();refreshUI();toast(t('tSaved'));};
  $('#btnEmpty').onclick=function(){Object.keys(P.work.items).forEach(function(k){var it=P.work.items[k];it.on=false;it.lock=false;it.why=null;});P.work.name=t('cfg')+' '+(P.configs.length+1);selected=null;syncAll();commit();};
  $('#imgClose').onclick=function(){$('#imgModal').hidden=true;};
  window.addEventListener('resize',resize);if(window.ResizeObserver)new ResizeObserver(resize).observe(vp);
  if(window.matchMedia)window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',readTheme);
  new MutationObserver(readTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
}
function start(){
  loadLocal().then(function(cur){
    applyLang();if(!projects.length)projects.push(exampleProject());
    bind();readTheme();resize();openProject(cur||projects[0].id);
    if(P.example&&!P.configs.length&&onList().length<=2){autoArrangeQuiet();}
    showPage(location.hash==='#map'?'map':location.hash==='#graph'?'graph':location.hash==='#sketch'?'sketch':location.hash==='#measure'?'meas':'3d');storageNote();loop();initRemote();
  });
}
function autoArrangeQuiet(){var tt=toast;toast=function(){};try{autoArrange();}finally{toast=tt;}hist=[snap()];histIdx=0;refreshUI();}
/* SKETCH */
/* ================= measure page: pick points or parts in 3D and read ΔX ΔY ΔZ (mm) and the straight distance ================= */
var MZ={init:false,mode:'pp',snap:'surf',src:null,pend:null,hidden:{},hover:null,sc:null,pick:[],byIid:{}};
function mzState(){var st=skState();if(!Array.isArray(st.meas))st.meas=[];return st.meas;}
function mzF(v){return fmt(Math.abs(v));}
function mzName(iid){if(iid==='frame')return t('mzFrame');var I=INST_BY[iid];if(!I)return '?';var nm=String(I.part.name||I.part.id),k=INST.filter(function(i){return i.part===I.part;});if(k.length>1)nm+=' #'+(k.indexOf(I)+1);return nm;}
function mzInit(){if(MZ.init)return;MZ.init=true;var cv=$('#mzCanvas');
  MZ.ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});MZ.ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  MZ.cam=new THREE.OrthographicCamera(-1,1,1,-1,1,1e6);MZ.ctl=new THREE.OrbitControls(MZ.cam,cv);MZ.ctl.enableDamping=false;MZ.ctl.screenSpacePanning=true;MZ.ctl.addEventListener('change',mzRender);
  MZ.ray=new THREE.Raycaster();
  cv.addEventListener('pointerdown',function(e){MZ.down=[e.clientX,e.clientY,e.button];});
  cv.addEventListener('pointerup',function(e){var d=MZ.down;MZ.down=null;if(!d||Math.hypot(e.clientX-d[0],e.clientY-d[1])>4)return;
    if(d[2]===2){var h=mzHit(e);if(h&&h.iid&&h.iid!=='frame'){MZ.hidden[h.iid]=1;mzBuild();mzPanel();}return;}if(d[2]===0)mzClick(e);});
  cv.addEventListener('pointermove',function(e){if(e.buttons)return;MZ.mv=e;if(!MZ.mvq){MZ.mvq=1;requestAnimationFrame(function(){MZ.mvq=0;mzHover(MZ.mv);});}});
  cv.addEventListener('pointerleave',function(){MZ.hover=null;mzMarks();mzRender();});
  if(window.ResizeObserver)new ResizeObserver(function(){mzResize();}).observe($('#mzWrap'));
  document.querySelectorAll('#mzSrc button').forEach(function(b){b.onclick=function(){MZ.src=b.dataset.v;MZ.hidden={};mzBuild(true);mzPanel();};});
  document.querySelectorAll('#mzShape button').forEach(function(b){b.onclick=function(){SK.mode=b.dataset.v;mzBuild();mzPanel();};});
  document.querySelectorAll('#mzMode button').forEach(function(b){b.onclick=function(){MZ.mode=b.dataset.v;MZ.pend=null;mzMarks();mzRender();mzPanel();};});
  document.querySelectorAll('#mzSnap button').forEach(function(b){b.onclick=function(){MZ.snap=b.dataset.v;mzPanel();};});
  document.querySelectorAll('#mzViews button').forEach(function(b){b.onclick=function(){mzView(b.dataset.v);};});
  $('#mzShowAll').onclick=function(){MZ.hidden={};mzBuild();mzPanel();};
  $('#mzClear').onclick=function(){var st=skState();st.meas=[];MZ.pend=null;touch();mzMarks();mzRender();mzPanel();};
  $('#mzCopy').onclick=function(){var rows=[[t('mzColWhat'),'ΔX','ΔY','ΔZ',t('mzColDist')].join('\t')];mzState().forEach(function(M){var c=mzCalc(M);if(!c)return;rows.push([mzTitle(M),mzF(c.d.x),mzF(c.d.y),mzF(c.d.z),M.k==='size'?'':mzF(c.d.length())].join('\t'));});
    var txt=rows.join('\n');try{navigator.clipboard.writeText(txt).then(function(){toast(t('mzCopied'));},function(){toast('✕');});}catch(e){toast('✕');}};}
function mzOpen(){mzInit();if(!MZ.src)MZ.src=Object.keys(skState().items||{}).some(function(k){return skState().items[k]&&skState().items[k].on;})?'sketch':'work';MZ.pend=null;mzBuild(!MZ.cam0);MZ.cam0=1;mzPanel();}
/* the measured scene is the same one the sketch / print draw (shaded), from the sketch or from the 3D layout */
function mzBuild(fit){if(!MZ.init)return;var keepW=PR.useWork,keepSel=SK.sel,r;PR.useWork=MZ.src==='work';SK.sel=null;try{r=skScene({shaded:true});}finally{PR.useWork=keepW;SK.sel=keepSel;}
  MZ.sc=r.sc;MZ.pick=[];MZ.byIid={};var nT=shell.n?shell.T.length/3:-1;
  r.sc.children.slice().forEach(function(o){if(!o.isMesh||o.userData.ring)return;var iid=o.userData.iid;if(iid){if(MZ.hidden[iid]){o.visible=false;r.sc.children.forEach(function(q){if(q!==o&&q.position.equals(o.position)&&q.quaternion.equals(o.quaternion)&&(q.isLineSegments||q.userData.ring))q.visible=false;});return;}MZ.byIid[iid]=o;MZ.pick.push(o);}
    else if(o.geometry&&o.geometry.getAttribute('position')&&o.geometry.getAttribute('position').count===nT){o.userData.iid='frame';MZ.byIid.frame=o;MZ.pick.push(o);}});
  r.sc.updateMatrixWorld(true);MZ.ann=new THREE.Group();MZ.ann.renderOrder=50;r.sc.add(MZ.ann);
  var b=new THREE.Box3();MZ.pick.forEach(function(m){if(m.visible)b.expandByObject(m);});if(b.isEmpty())b.set(new THREE.Vector3(-300,-300,-300),new THREE.Vector3(300,300,300));MZ.box=b;MZ.R=Math.max(50,b.getSize(new THREE.Vector3()).length()/2);
  if(fit)mzView('iso');else mzResize();mzMarks();mzRender();}
function mzResize(){if(!MZ.init)return;var w=$('#mzWrap'),W=Math.max(10,w.clientWidth),H=Math.max(10,w.clientHeight);MZ.ren.setSize(W,H,false);var hh=(MZ.cam.top-MZ.cam.bottom)/2||MZ.R||500;MZ.cam.top=hh;MZ.cam.bottom=-hh;MZ.cam.left=-hh*W/H;MZ.cam.right=hh*W/H;MZ.cam.updateProjectionMatrix();mzRender();}
function mzView(v){if(!MZ.sc)return;var c=MZ.box.getCenter(new THREE.Vector3()),R=MZ.R,dir;
  if(v==='iso'){var ps=prState().persp,az=ps.az*PI/180,el=ps.el*PI/180;dir=new THREE.Vector3(Math.cos(el)*Math.sin(az),Math.sin(el),Math.cos(el)*Math.cos(az));MZ.cam.up.set(0,1,0);}
  else{var V=SKV.filter(function(q){return q.v===v;})[0];dir=new THREE.Vector3(V.d[0],V.d[1],V.d[2]);MZ.cam.up.set(V.w[0],V.w[1],V.w[2]);}
  MZ.cam.position.copy(c).addScaledVector(dir,R*6);MZ.cam.near=1;MZ.cam.far=R*20;MZ.cam.zoom=1;MZ.cam.top=R*1.1;MZ.cam.bottom=-R*1.1;MZ.ctl.target.copy(c);MZ.cam.lookAt(c);MZ.ctl.update();mzResize();}
function mzRender(){if(!MZ.sc||$('#measView').hidden)return;MZ.ren.setClearColor(new THREE.Color(theme.viewport||'#e9ece4'),1);MZ.ren.render(MZ.sc,MZ.cam);mzLabels();}
function mzHit(e){if(!MZ.sc)return null;var rc=$('#mzCanvas').getBoundingClientRect(),v=new THREE.Vector2((e.clientX-rc.left)/rc.width*2-1,-(e.clientY-rc.top)/rc.height*2+1);MZ.ray.setFromCamera(v,MZ.cam);
  var hs=MZ.ray.intersectObjects(MZ.pick.filter(function(m){return m.visible;}),false);if(!hs.length)return null;var h=hs[0];return {m:h.object,iid:h.object.userData.iid,p:h.point.clone(),face:h.face};}
/* a picked point: on the surface, the nearest corner of the triangle under the pointer, or the centre of the part's envelope */
function mzSnap(h){if(!h)return null;var m=h.m,w;
  if(MZ.snap==='center'&&h.iid!=='frame')w=new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3());
  else if(MZ.snap==='vert'&&h.face){var pa=m.geometry.getAttribute('position'),bd=1e18;[h.face.a,h.face.b,h.face.c].forEach(function(k){var q=new THREE.Vector3().fromBufferAttribute(pa,k).applyMatrix4(m.matrixWorld),d=q.distanceToSquared(h.p);if(d<bd){bd=d;w=q;}});}
  else w=h.p.clone();
  return {iid:h.iid,l:m.worldToLocal(w.clone()).toArray().map(function(x){return Math.round(x*1000)/1000;}),w:w.toArray()};}
/* stored points follow their part: kept in the part's own frame, so they move when the part moves */
function mzW(pt){if(!pt)return null;var m=MZ.byIid[pt.iid];if(m&&pt.l)return new THREE.Vector3(pt.l[0],pt.l[1],pt.l[2]).applyMatrix4(m.matrixWorld);return pt.w?new THREE.Vector3(pt.w[0],pt.w[1],pt.w[2]):null;}
function mzBox(iid){var m=MZ.byIid[iid];return m?new THREE.Box3().setFromObject(m):null;}
function mzCalc(M){var A,B;
  if(M.k==='pp'){A=mzW(M.a);B=mzW(M.b);if(!A||!B)return null;return {A:A,B:B,d:B.clone().sub(A)};}
  if(M.k==='size'){var bx=mzBox(M.a);if(!bx)return null;return {A:bx.min.clone(),B:bx.max.clone(),d:bx.getSize(new THREE.Vector3()),ba:bx};}
  var ba=mzBox(M.a),bb=mzBox(M.b);if(!ba||!bb)return null;A=new THREE.Vector3();B=new THREE.Vector3();var ov={},touch=true;
  ['x','y','z'].forEach(function(ax){var a0=ba.min[ax],a1=ba.max[ax],b0=bb.min[ax],b1=bb.max[ax];if(b0>=a1){A[ax]=a1;B[ax]=b0;touch=false;}else if(a0>=b1){A[ax]=a0;B[ax]=b1;touch=false;}else{var lo=Math.max(a0,b0),hi=Math.min(a1,b1);A[ax]=B[ax]=(lo+hi)/2;ov[ax]=hi-lo;}});
  return {A:A,B:B,d:B.clone().sub(A),ba:ba,bb:bb,ov:ov,inside:touch,cc:bb.getCenter(new THREE.Vector3()).sub(ba.getCenter(new THREE.Vector3()))};}
function mzTitle(M){if(M.k==='size')return t('mzSizeOf')+' '+mzName(M.a);if(M.k==='obj')return mzName(M.a)+' ↔ '+mzName(M.b);return mzName(M.a.iid)+' ↔ '+mzName(M.b.iid);}
function mzClick(e){var h=mzHit(e);if(!h){MZ.pend=null;mzMarks();mzRender();mzHint();return;}var L=mzState(),M=null;
  if(MZ.mode==='size'){if(h.iid==='frame'&&!MZ.byIid.frame)return;M={k:'size',a:h.iid};}
  else if(MZ.mode==='obj'){if(!MZ.pend){MZ.pend={iid:h.iid};}else if(MZ.pend.iid!==h.iid){M={k:'obj',a:MZ.pend.iid,b:h.iid};MZ.pend=null;}}
  else{var s=mzSnap(h);if(!MZ.pend)MZ.pend=s;else{M={k:'pp',a:MZ.pend,b:s};MZ.pend=null;}}
  if(M){M.id=uid('mz');L.push(M);touch();mzPanel();}mzMarks();mzRender();mzHint();}
function mzHover(e){var h=mzHit(e);MZ.hover=h?(MZ.mode==='pp'?mzSnap(h):{iid:h.iid}):null;$('#mzCanvas').style.cursor=h?'crosshair':'grab';var nm=$('#mzOver');if(nm)nm.textContent=h?mzName(h.iid):'';mzMarks();mzRender();}
function mzHint(){var k=MZ.mode,p=!!MZ.pend,h=$('#mzHint');if(h)h.textContent=t(k==='size'?'mzHSize':k==='obj'?(p?'mzHObj2':'mzHObj1'):(p?'mzHPt2':'mzHPt1'));}
/* annotations: points, the straight line, and the X / Y / Z legs (red / green / blue, like the axes) */
var MZ_AX=[['x','#d0402b'],['y','#2f9a44'],['z','#2563c9']];
function mzMarks(){if(!MZ.ann)return;var G=MZ.ann;while(G.children.length){var o=G.children.pop();if(o.geometry&&!o.userData.shared)o.geometry.dispose();}MZ.lab=[];var R=MZ.R||500,rs=R*0.008;
  if(!MZ.sph)MZ.sph=new THREE.SphereGeometry(1,16,12);
  function mat(c,dash){return dash?new THREE.LineDashedMaterial({color:c,dashSize:R*0.02,gapSize:R*0.012,depthTest:false,transparent:true}):new THREE.LineBasicMaterial({color:c,depthTest:false,transparent:true});}
  function line(a,b,c,dash){var g=new THREE.BufferGeometry().setFromPoints([a,b]),l=new THREE.Line(g,mat(c,dash));if(dash)l.computeLineDistances();l.renderOrder=60;G.add(l);return l;}
  function dot(p,c,s){var m=new THREE.Mesh(MZ.sph,new THREE.MeshBasicMaterial({color:c,depthTest:false,transparent:true}));m.userData.shared=1;m.scale.setScalar(s||rs);m.position.copy(p);m.renderOrder=61;G.add(m);}
  function boxH(b,c){var h=new THREE.Box3Helper(b,new THREE.Color(c));h.material.depthTest=false;h.material.transparent=true;h.material.opacity=0.8;h.renderOrder=59;G.add(h);}
  function legs(A,B,cls){var P0=A.clone(),P1=new THREE.Vector3(B.x,A.y,A.z),P2=new THREE.Vector3(B.x,B.y,A.z),pts=[P0,P1,P2,B.clone()];
    MZ_AX.forEach(function(ax,i){var a=pts[i],b=pts[i+1],v=Math.abs(b[ax[0]]-a[ax[0]]);if(v<0.05)return;line(a,b,ax[1],true);MZ.lab.push({p:a.clone().add(b).multiplyScalar(0.5),txt:ax[0].toUpperCase()+' '+mzF(v),c:ax[1],cls:cls});});}
  mzState().forEach(function(M){var c=mzCalc(M);if(!c)return;
    if(M.k==='size'){boxH(c.ba,'#1b1c1a');var mn=c.ba.min,mx=c.ba.max,o=mn.clone();[[new THREE.Vector3(mx.x,mn.y,mn.z),0],[new THREE.Vector3(mn.x,mx.y,mn.z),1],[new THREE.Vector3(mn.x,mn.y,mx.z),2]].forEach(function(q){var ax=MZ_AX[q[1]];line(o,q[0],ax[1]);MZ.lab.push({p:o.clone().add(q[0]).multiplyScalar(0.5),txt:ax[0].toUpperCase()+' '+mzF(q[0][ax[0]]-o[ax[0]]),c:ax[1],cls:'big'});});dot(o,'#1b1c1a');return;}
    if(M.k==='obj'){boxH(c.ba,'#6b7280');boxH(c.bb,'#6b7280');}
    legs(c.A,c.B,'');line(c.A,c.B,'#1b1c1a');dot(c.A,'#1b1c1a');dot(c.B,'#1b1c1a');
    MZ.lab.push({p:c.A.clone().add(c.B).multiplyScalar(0.5),txt:(M.k==='obj'&&c.inside?t('mzTouch'):mzF(c.d.length())),c:'#1b1c1a',cls:'big'});});
  if(MZ.pend){var pa=MZ.mode==='obj'?null:mzW(MZ.pend);if(pa)dot(pa,'#e07b00',rs*1.3);if(MZ.mode==='obj'){var bp=mzBox(MZ.pend.iid);if(bp)boxH(bp,'#e07b00');}
    if(pa&&MZ.hover&&MZ.hover.w){var hb=mzW(MZ.hover);legs(pa,hb,'live');line(pa,hb,'#e07b00');MZ.lab.push({p:pa.clone().add(hb).multiplyScalar(0.5),txt:mzF(hb.distanceTo(pa)),c:'#e07b00',cls:'big live'});}}
  if(MZ.hover){if(MZ.hover.w)dot(mzW(MZ.hover),'#e07b00',rs);else if(MZ.mode!=='pp'){var bh=mzBox(MZ.hover.iid);if(bh)boxH(bh,'#e07b00');}}}
function mzLabels(){var box=$('#mzLabels');if(!box)return;box.textContent='';var w=$('#mzWrap'),W=w.clientWidth,H=w.clientHeight;(MZ.lab||[]).forEach(function(L){var v=L.p.clone().project(MZ.cam);if(v.z>1||v.z<-1)return;var d=el('div','mzl '+(L.cls||''),L.txt);d.style.left=((v.x+1)/2*W)+'px';d.style.top=((1-v.y)/2*H)+'px';d.style.borderColor=L.c;d.style.color=L.c;box.appendChild(d);});}
function mzPanel(){setSeg('mzSrc',MZ.src);setSeg('mzShape',SK.mode);setSeg('mzMode',MZ.mode);setSeg('mzSnap',MZ.snap);$('#mzSnapRow').hidden=MZ.mode!=='pp';
  var nh=Object.keys(MZ.hidden).length;$('#mzHidRow').hidden=!nh;$('#mzHidN').textContent=t('mzHidden').replace('{a}',nh);mzHint();
  var list=$('#mzList');list.textContent='';var L=mzState();$('#mzEmpty').hidden=!!L.length;$('#mzClear').disabled=!L.length;$('#mzCopy').disabled=!L.length;
  L.slice().reverse().forEach(function(M){var c=mzCalc(M),row=el('div','mzrow');var hd=el('div','mzrh');hd.appendChild(el('b','',mzTitle(M)));hd.appendChild(btn('small','✕',function(){var st=skState();st.meas=mzState().filter(function(q){return q!==M;});touch();mzMarks();mzRender();mzPanel();}));row.appendChild(hd);
    if(!c){row.appendChild(el('div','fine',t('mzGone')));list.appendChild(row);return;}
    var g=el('div','mzg');MZ_AX.forEach(function(ax){var k=el('span','mzv');k.style.color=ax[1];k.textContent=(M.k==='size'?'':'Δ')+ax[0].toUpperCase()+' '+mzF(c.d[ax[0]]);g.appendChild(k);});row.appendChild(g);
    if(M.k!=='size')row.appendChild(el('div','mzd',(M.k==='obj'?t('mzGap'):t('mzDist'))+': '+(M.k==='obj'&&c.inside?t('mzTouch'):mzF(c.d.length())+' '+t('hxMm'))));
    if(M.k==='obj'){row.appendChild(el('div','fine',t('mzCC')+': '+mzF(c.cc.length())+' '+t('hxMm')+' (ΔX '+mzF(c.cc.x)+' · ΔY '+mzF(c.cc.y)+' · ΔZ '+mzF(c.cc.z)+')'));var ovs=Object.keys(c.ov).map(function(a){return a.toUpperCase()+' '+mzF(c.ov[a]);});if(ovs.length)row.appendChild(el('div','fine',t('mzOv')+': '+ovs.join(' · ')));}
    else if(M.k==='size')row.appendChild(el('div','fine',t('mzSizeNote')));
    list.appendChild(row);});}
/* ================= print sheet: A4 portrait, laid out like Yoav's sketch; preview, adjust, then download ================= */
/* boxes are fractions of the page: front | side, top | perspective (tall), notes under top */
var PR={sel:null,drag:null,ren:null,scale:0.32,out:'print',hxT:0};
var PR_BOX={persp:[0.045,0.03,0.955,0.355],front:[0.045,0.375,0.49,0.65],side:[0.51,0.375,0.955,0.65],top:[0.045,0.67,0.49,0.965],notes:[0.51,0.67,0.955,0.965]};
var PR_W=2480,PR_H=3508;
function prState(){var st=skState();if(!st.print)st.print={};var p=st.print;if(!p.views)p.views={front:{pan:[0,0]},side:{pan:[0,0]},top:{pan:[0,0]}};if(p.zoom===undefined)p.zoom=1;if(!p.persp||(p.persp.az===35&&p.persp.el===22))p.persp=Object.assign(p.persp||{zoom:1},{az:45,el:35.26});if(!p.texts)p.texts=[];if(p.title===undefined)p.title=st.title||'';if(p.note===undefined)p.note=st.note||'';if(p.legend===undefined)p.legend=true;if(p.labels===undefined)p.labels=true;if(p.frame===undefined)p.frame=true;if(!p.off)p.off={};if(p.cables===undefined)p.cables=!!SK.links;return p;}
function prRect(key,S){var b=PR_BOX[key];return [b[0]*PR_W*S,b[1]*PR_H*S,(b[2]-b[0])*PR_W*S,(b[3]-b[1])*PR_H*S];}
/* the three drawings share one scale (zoom 100% = the frame and parts fit every box) */
function prK(){var b=skBox(),sz=b.getSize(new THREE.Vector3()),pad=60;var k=0;SKV.forEach(function(V){var r=prRect(V.v,1),eu=Math.abs(V.u[0])*sz.x+Math.abs(V.u[1])*sz.y+Math.abs(V.u[2])*sz.z,ev=Math.abs(V.w[0])*sz.x+Math.abs(V.w[1])*sz.y+Math.abs(V.w[2])*sz.z;k=Math.max(k,eu/(r[2]-2*pad),ev/(r[3]-2*pad));});return k/prState().zoom;}
function prCam(V,w,h,k){var c=skBox().getCenter(new THREE.Vector3()),pv=prState().views[V.v]||{pan:[0,0]},cx=c.x+V.u[0]*pv.pan[0]+V.w[0]*pv.pan[1],cy=c.y+V.u[1]*pv.pan[0]+V.w[1]*pv.pan[1],cz=c.z+V.u[2]*pv.pan[0]+V.w[2]*pv.pan[1];
  var cam=new THREE.OrthographicCamera(-w*k/2,w*k/2,h*k/2,-h*k/2,1,40000);cam.position.set(cx+V.d[0]*10000,cy+V.d[1]*10000,cz+V.d[2]*10000);cam.up.set(V.w[0],V.w[1],V.w[2]);cam.lookAt(cx,cy,cz);cam.updateProjectionMatrix();return cam;}
function prPerspCam(w,h){var ps=prState().persp,b=skBox(),c=b.getCenter(new THREE.Vector3()),r=b.getSize(new THREE.Vector3()).length()/2,cam=new THREE.OrthographicCamera(),hh=r*1.05/ps.zoom,d=r*6;if(w/h<1)hh/=Math.max(0.6,w/h);cam.left=-hh*w/h;cam.right=hh*w/h;cam.top=hh;cam.bottom=-hh;cam.near=1;cam.far=d+r*20;
  var az=ps.az*PI/180,el=ps.el*PI/180;cam.position.set(c.x+d*Math.cos(el)*Math.sin(az),c.y+d*Math.sin(el),c.z+d*Math.cos(el)*Math.cos(az));cam.lookAt(c);var pp=ps.pan||[0,0];if(pp[0]||pp[1])cam.setViewOffset(w,h,-pp[0]*w,-pp[1]*h,w,h);cam.updateProjectionMatrix();return cam;}
/* draw the whole sheet at scale S (1 = 300 dpi print) */
function prCompose(S,forExport){var cv=document.createElement('canvas');cv.width=Math.round(PR_W*S);cv.height=Math.round(PR_H*S);var x=cv.getContext('2d'),pr=prState(),rtl=lang==='he',L=skLegendRows(1);
  x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);if(!PR.ren){PR.ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});PR.ren.setPixelRatio(1);PR.ren.autoClear=false;}var ren=PR.ren;
  var keepSel=SK.sel;SK.sel=null;var nf=pr.frame===false,flat=skScene({noFrame:nf,pr:1}),shade=skScene({shaded:true,noFrame:nf,pr:1});SK.sel=keepSel;var k=prK()/S;
  function frame(r,lab){x.strokeStyle='#9aa093';x.lineWidth=Math.max(1,2*S);x.strokeRect(r[0],r[1],r[2],r[3]);if(pr.labels&&lab){x.fillStyle='#1b1c1a';x.font='600 '+Math.round(40*S)+'px Heebo, Arial, sans-serif';x.direction=rtl?'rtl':'ltr';x.textAlign=rtl?'right':'left';x.fillText(lab,rtl?r[0]+r[2]-18*S:r[0]+18*S,r[1]+50*S);}}
  SKV.forEach(function(V){var r=prRect(V.v,S),w=Math.round(r[2]),h=Math.round(r[3]);ren.setSize(w,h,false);ren.setClearColor(0xffffff,1);ren.clear();var cam=prCam(V,w,h,k);ren.render(flat.sc,cam);if(SK.ghost)ren.render(flat.gh,cam);x.drawImage(ren.domElement,r[0],r[1]);frame(r,t(V.lab));});
  var rp=prRect('persp',S),wp=Math.round(rp[2]),hp=Math.round(rp[3]);ren.setSize(wp,hp,false);ren.setClearColor(0xffffff,1);ren.clear();ren.render(shade.sc,prPerspCam(wp,hp));x.drawImage(ren.domElement,rp[0],rp[1]);frame(rp,t('prPersp'));
  /* notes box: title, legend, explanation */
  var rn=prRect('notes',S),pad=36*S,xr=rtl?rn[0]+rn[2]-pad:rn[0]+pad,y=rn[1]+pad;frame(rn,'');x.direction=rtl?'rtl':'ltr';x.textAlign=rtl?'right':'left';x.fillStyle='#1b1c1a';
  function wrap(txt,font,lh,maxw,maxY){x.font=font;var out=[];String(txt||'').split('\n').forEach(function(par){var ln='';par.split(/\s+/).filter(Boolean).forEach(function(wd){var tt=ln?ln+' '+wd:wd;if(x.measureText(tt).width>maxw&&ln){out.push(ln);ln=wd;}else ln=tt;});out.push(ln);});out.forEach(function(l){if(y+lh>maxY)return;y+=lh;x.fillText(l,xr,y);});}
  var inner=rn[2]-2*pad,bottom=rn[1]+rn[3]-pad;
  if(pr.title){wrap(pr.title,'700 '+Math.round(54*S)+'px Heebo, Arial, sans-serif',64*S,inner,bottom);y+=14*S;}
  x.font='400 '+Math.round(26*S)+'px Heebo, Arial, sans-serif';x.fillStyle='#666b63';y+=34*S;x.fillText(P.name+' · '+new Date().toLocaleDateString(rtl?'he-IL':'en-GB')+' · '+t('prScale')+' 1:'+Math.round(k*S*(300/25.4)),xr,y);x.fillStyle='#1b1c1a';y+=18*S;
  var F=function(w,px){return w+' '+Math.round(px)+'px Heebo, Arial, sans-serif';},nfs=27*S,nlh=38*S,noteLines=[];
  if(pr.note){x.font=F('400',nfs);String(pr.note).split('\n').forEach(function(par){var ln='';par.split(/\s+/).filter(Boolean).forEach(function(wd){var tt=ln?ln+' '+wd:wd;if(x.measureText(tt).width>inner&&ln){noteLines.push(ln);ln=wd;}else ln=tt;});noteLines.push(ln);});noteLines=noteLines.slice(0,10);}
  var noteH=pr.note?(24*S+40*S+noteLines.length*nlh+8*S):0,legBottom=bottom-noteH;
  if(pr.legend&&L.length){y+=50*S;x.font=F('700',32*S);x.fillStyle='#1b1c1a';x.fillText(t('skLegendT'),xr,y);y+=12*S;
    var G=[],gi={};L.forEach(function(rw){var c=rw.p.cat||'—';if(!(c in gi)){gi[c]=G.length;G.push({cat:c,rows:[],n:0});}var g=G[gi[c]];g.rows.push(rw);g.n+=rw.n;});
    var HH=40,HB=34,GB=3,GG=12,gh=function(g){return HH+g.rows.length*(HB+GB)+GG;},tot=0;G.forEach(function(g){tot+=gh(g);});
    var best=G.length,bd=1e9,acc=0;for(var gi2=0;gi2<G.length-1;gi2++){acc+=gh(G[gi2]);var dd=Math.abs(tot-2*acc);if(dd<bd){bd=dd;best=gi2+1;}}
    var cols=G.length>1?[G.slice(0,best),G.slice(best)]:[G],colH=0;cols.forEach(function(c){var hh=0;c.forEach(function(g){hh+=gh(g);});colH=Math.max(colH,hh);});
    var f=Math.min(1,Math.max(0.3,(legBottom-y)/(colH*S)))*S,cg=26*S,cw=cols.length>1?(inner-cg)/2:inner;
    cols.forEach(function(col,ci){var yy=y,x0=rtl?xr-ci*(cw+cg):xr+ci*(cw+cg),xe=rtl?x0-cw:x0+cw,bx=Math.min(x0,xe);
      col.forEach(function(g){var hue=catHue(g.cat);yy+=HH*f;x.direction=rtl?'rtl':'ltr';x.textAlign=rtl?'right':'left';x.font=F('700',25*f);x.fillStyle=hslHex(hue,0.6,0.3);x.fillText(g.cat,x0,yy-10*f);
        x.direction='ltr';x.textAlign=rtl?'left':'right';x.font=F('400',24*f);x.fillStyle='#666b63';x.fillText(String(g.n),xe,yy-10*f);
        g.rows.forEach(function(rw){var by=yy+GB*f,bh=HB*f,ty=by+bh*0.5;x.fillStyle=rw.c;x.fillRect(bx,by,cw,bh);var tc=textOn(rw.c),q=rw.n>1?'×'+rw.n:'';x.textBaseline='middle';
          x.fillStyle=tc;x.direction=rtl?'rtl':'ltr';x.textAlign=rtl?'right':'left';x.font=F('600',21*f);var lb=String(rw.p.name||rw.p.id).trim(),mw=cw-24*f-(q?56*f:0),cut=false;while(x.measureText(lb+(cut?'…':'')).width>mw&&lb.length>3){lb=lb.slice(0,-1);cut=true;}x.fillText(lb+(cut?'…':''),rtl?x0-12*f:x0+12*f,ty);
          if(q){x.direction='ltr';x.textAlign=rtl?'left':'right';x.font=F('700',21*f);x.fillText(q,rtl?xe+12*f:xe-12*f,ty);}x.textBaseline='alphabetic';yy=by+bh;});yy+=GG*f;});});
    x.direction=rtl?'rtl':'ltr';x.textAlign=rtl?'right':'left';}
  if(pr.note){var ny=bottom-noteH+24*S;x.strokeStyle='#1b1c1a';x.lineWidth=Math.max(1,2*S);x.beginPath();x.moveTo(rn[0]+pad,ny);x.lineTo(rn[0]+rn[2]-pad,ny);x.stroke();y=ny+40*S;x.fillStyle='#1b1c1a';x.font=F('700',30*S);x.fillText(t('skWhyT'),xr,y);x.font=F('400',nfs);x.fillStyle='#333';noteLines.forEach(function(l){y+=nlh;x.fillText(l,xr,y);});}
  /* free text boxes */
  pr.texts.forEach(function(tx){var fs=Math.round((tx.size||36)*S);x.font=(tx.bold?'700 ':'400 ')+fs+'px Heebo, Arial, sans-serif';x.fillStyle=tx.color||'#1b1c1a';x.direction=rtl?'rtl':'ltr';x.textAlign='center';var lines=String(tx.txt||'').split('\n'),lh=fs*1.25,mw=0;
    lines.forEach(function(l,ix){x.fillText(l,tx.x*cv.width,tx.y*cv.height+ix*lh);mw=Math.max(mw,x.measureText(l).width);});tx._bb=[tx.x*cv.width-mw/2-8*S,tx.y*cv.height-fs,mw+16*S,lines.length*lh+8*S];
    if(!forExport&&PR.sel===tx.id){x.strokeStyle=theme.accent||'#1c3f8f';x.setLineDash([8,6]);x.lineWidth=2;x.strokeRect(tx._bb[0],tx._bb[1],tx._bb[2],tx._bb[3]);x.setLineDash([]);}});
  return cv;}
/* exact angle of the isometric view: two number fields + quick buttons, kept in step with dragging */
function prAngSync(){var ps=prState().persp,az=((ps.az%360)+360)%360,fz=$('#prAz'),fe=$('#prEl');if(!fz)return;if(document.activeElement!==fz)fz.value=String(Math.round(az*100)/100);if(document.activeElement!==fe)fe.value=String(Math.round(ps.el*100)/100);
  document.querySelectorAll('#prAngQ button').forEach(function(b){b.setAttribute('aria-pressed',String(Math.abs(az-(+b.dataset.az))<0.05&&Math.abs(ps.el-35.26)<0.05));});
  document.querySelectorAll('#prAngK button').forEach(function(b){b.setAttribute('aria-pressed',String(Math.abs(ps.el-(+b.dataset.el))<0.05));});}
/* one view alone on an A3 page (300 dpi). front, side and top share one scale; the isometric view uses the chosen angle */
var A3V={front:'vFront',side:'vSide',top:'vTop',persp:'prIso'};
function prA3(key,S){S=S||1;var pr=prState(),land=pr.a3o!=='p',W=Math.round((land?4961:3508)*S),H=Math.round((land?3508:4961)*S),cv=document.createElement('canvas');cv.width=W;cv.height=H;var x=cv.getContext('2d'),rtl=lang==='he';x.fillStyle='#fff';x.fillRect(0,0,W,H);
  if(!PR.ren){PR.ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});PR.ren.setPixelRatio(1);PR.ren.autoClear=false;}var ren=PR.ren;
  var keepSel=SK.sel;SK.sel=null;var nf=pr.frame===false,sc=skScene(key==='persp'?{shaded:true,noFrame:nf,pr:1}:{noFrame:nf,pr:1});SK.sel=keepSel;
  var m=Math.round(Math.min(W,H)*0.05),foot=pr.labels!==false?150*S:0,r=[m,m,W-2*m,H-2*m-foot],w=Math.round(r[2]),hh=Math.round(r[3]),cam,scl='';
  var BB=new THREE.Box3().setFromObject(sc.sc);if(BB.isEmpty())BB=skBox();
  if(key==='persp'){var ps=pr.persp,z0=ps.zoom,p0=ps.pan;ps.zoom=1;ps.pan=[0,0];cam=prPerspCam(w,hh);ps.zoom=z0;ps.pan=p0;cam.updateMatrixWorld();var bx=BB,mn=[1e9,1e9],mx=[-1e9,-1e9];[0,1].forEach(function(i){[0,1].forEach(function(j){[0,1].forEach(function(l){var v=new THREE.Vector3(i?bx.max.x:bx.min.x,j?bx.max.y:bx.min.y,l?bx.max.z:bx.min.z).applyMatrix4(cam.matrixWorldInverse);mn[0]=Math.min(mn[0],v.x);mn[1]=Math.min(mn[1],v.y);mx[0]=Math.max(mx[0],v.x);mx[1]=Math.max(mx[1],v.y);});});});
    var qx=(mn[0]+mx[0])/2,qy=(mn[1]+mx[1])/2,hw=Math.max((mx[0]-mn[0])/2,(mx[1]-mn[1])/2*w/hh)*1.04,hv=hw*hh/w;cam.left=qx-hw;cam.right=qx+hw;cam.top=qy+hv;cam.bottom=qy-hv;cam.updateProjectionMatrix();}
  else{var sz=BB.getSize(new THREE.Vector3()),k=0;SKV.forEach(function(V){var eu=Math.abs(V.u[0])*sz.x+Math.abs(V.u[1])*sz.y+Math.abs(V.u[2])*sz.z,ev=Math.abs(V.w[0])*sz.x+Math.abs(V.w[1])*sz.y+Math.abs(V.w[2])*sz.z;k=Math.max(k,eu/(w*0.94),ev/(hh*0.94));});
    var V=SKV.filter(function(v){return v.v===key;})[0],c=BB.getCenter(new THREE.Vector3());cam=new THREE.OrthographicCamera(-w*k/2,w*k/2,hh*k/2,-hh*k/2,1,40000);cam.position.set(c.x+V.d[0]*10000,c.y+V.d[1]*10000,c.z+V.d[2]*10000);cam.up.set(V.w[0],V.w[1],V.w[2]);cam.lookAt(c);cam.updateProjectionMatrix();scl=t('prScale')+' 1:'+Math.round(k*S*300/25.4);}
  ren.setSize(w,hh,false);ren.setClearColor(0xffffff,1);ren.clear();ren.render(sc.sc,cam);if(key!=='persp'&&SK.ghost)ren.render(sc.gh,cam);x.drawImage(ren.domElement,0,0,ren.domElement.width,ren.domElement.height,r[0],r[1],w,hh);
  if(foot){var yb=H-m-30*S;x.fillStyle='#1b1c1a';x.font='600 '+Math.round(64*S)+'px Heebo, Arial, sans-serif';x.direction=rtl?'rtl':'ltr';x.textAlign=rtl?'right':'left';var lab=t(A3V[key])+(key==='persp'?' · '+t('prAz').replace(' (°)','')+' \u2066'+Math.round(((pr.persp.az%360)+360)%360*10)/10+'°\u2069 · '+t('prEl').replace(' (°)','')+' \u2066'+Math.round(pr.persp.el*10)/10+'°\u2069':'');x.fillText(lab,rtl?W-m:m,yb);
    x.font='400 '+Math.round(44*S)+'px Heebo, Arial, sans-serif';x.fillStyle='#666b63';x.textAlign=rtl?'left':'right';x.fillText((pr.title||P.name)+(scl?' · '+scl:'')+' · A3',rtl?m:W-m,yb);}
  return cv;}
function prA3Save(key){var keys=key==='all'?['front','side','top','persp']:[key],nm=safeName(prState().title||P.name),i=0;toast(t('prA3Busy'));
  (function next(){if(i>=keys.length){toast(t('prA3Done').replace('{a}',keys.length));return;}var k=keys[i++];setTimeout(function(){try{var a4=k==='sheet',cv=a4?prCompose(1,true):prA3(k);cv.toBlob(function(b){saveFile(nm+'-'+k+(a4?'-A4':'-A3')+'.png',b,false);setTimeout(next,400);},'image/png');}catch(e){console.error('A3',e);toast('A3 ✕');}},30);})();}
function prDraw(){if(PR.out==='html'){hxPrevSched();return;}if(PR.out==='png'){var k=PR.a3k||'persp',pv0=$('#prCanvas'),avail=Math.max(380,window.innerHeight*0.96-150),cv0=k==='sheet'?prCompose(PR.scale,false):prA3(k,Math.min(0.2,avail/(prState().a3o==='p'?4961:3508)));pv0.width=cv0.width;pv0.height=cv0.height;pv0.getContext('2d').drawImage(cv0,0,0);return;}if(prState().style==='sch'){scDraw();return;}var cv=prCompose(PR.scale,false),pv=$('#prCanvas');pv.width=cv.width;pv.height=cv.height;pv.getContext('2d').drawImage(cv,0,0);$('#prZoomL').textContent=Math.round(prState().zoom*100)+'%';}
function prOpen(src){if(src)PR.src=src;if(!PR.src)PR.src='work';PR.useWork=PR.src==='work';setSeg('prSrc',PR.src);var pr=prState();$('#prFrame').checked=pr.frame!==false;$('#printModal').hidden=false;var avail=Math.max(380,window.innerHeight*0.96-150);PR.scale=Math.min(0.4,avail/PR_H);$('#prTitle').value=pr.title;$('#prNote').value=pr.note;$('#prLegend').checked=pr.legend;$('#prPresent').checked=pr.present!==false;$('#prSpinSee').checked=pr.spinSee!==false;$('#prSpinSee').closest('label').hidden=!P.parts.some(isSpin);$('#prLabels').checked=pr.labels;$('#prCables').checked=!!pr.cables;setSeg('prA3v',PR.a3k||'persp');prAngSync();setSeg('prA3o',pr.a3o==='p'?'p':'l');prTexts();prStyle();prDraw();}
function prTexts(){var box=$('#prTextList'),pr=prState();box.textContent='';pr.texts.forEach(function(tx){var row=el('div','prtx'+(PR.sel===tx.id?' on':''));var ta=el('textarea');ta.rows=2;ta.value=tx.txt;ta.oninput=function(){tx.txt=ta.value;touch();prDraw();};ta.onfocus=function(){PR.sel=tx.id;prDraw();};row.appendChild(ta);
    var ctl=el('div','row');var sz=el('input');sz.type='number';sz.min='12';sz.max='200';sz.value=String(tx.size||36);sz.title=t('prSize');sz.style.width='64px';sz.onchange=function(){tx.size=Math.max(12,Math.min(200,+sz.value||36));touch();prDraw();};ctl.appendChild(sz);
    var bd=btn('small'+(tx.bold?' solid':''),'B',function(){tx.bold=!tx.bold;touch();prTexts();prDraw();});ctl.appendChild(bd);var co=el('input');co.type='color';co.value=tx.color||'#1b1c1a';co.oninput=function(){tx.color=co.value;touch();prDraw();};co.style.width='40px';ctl.appendChild(co);
    ctl.appendChild(btn('small danger','✕',function(){pr.texts=pr.texts.filter(function(o){return o!==tx;});touch();prTexts();prDraw();}));row.appendChild(ctl);box.appendChild(row);});}
function prHit(px,py){var pr=prState(),S=PR.scale;for(var i=pr.texts.length-1;i>=0;i--){var b=pr.texts[i]._bb;if(b&&px>=b[0]&&px<=b[0]+b[2]&&py>=b[1]&&py<=b[1]+b[3])return {text:pr.texts[i]};}
  var keys=['front','side','top','persp'];for(var j=0;j<keys.length;j++){var r=prRect(keys[j],S);if(px>=r[0]&&px<=r[0]+r[2]&&py>=r[1]&&py<=r[1]+r[3])return {view:keys[j]};}return null;}
function prPt(e){var c=$('#prCanvas'),rc=c.getBoundingClientRect();return [(e.clientX-rc.left)*c.width/rc.width,(e.clientY-rc.top)*c.height/rc.height,c.width/rc.width];}
function prBind(){var c=$('#prCanvas');
  c.addEventListener('pointerdown',function(e){if(PR.out==='png'){if((PR.a3k||'persp')!=='persp')return;e.preventDefault();c.setPointerCapture(e.pointerId);var pp=prState().persp;PR.drag={persp:true,s:[pp.az,pp.el],m:[e.clientX,e.clientY]};return;}var p=prPt(e),h=prHit(p[0],p[1]);if(!h){PR.sel=null;prTexts();prDraw();return;}e.preventDefault();c.setPointerCapture(e.pointerId);var pr=prState();
    if(h.text){PR.sel=h.text.id;PR.drag={text:h.text,s:[h.text.x,h.text.y],m:[e.clientX,e.clientY]};prTexts();prDraw();return;}
    if(h.view==='persp'&&e.shiftKey){var pp0=pr.persp.pan||[0,0];PR.drag={ppan:true,s:pp0.slice(),m:[e.clientX,e.clientY],sc:p[2]};}else if(h.view==='persp')PR.drag={persp:true,s:[pr.persp.az,pr.persp.el],m:[e.clientX,e.clientY]};else{var vv=pr.views[h.view]||(pr.views[h.view]={pan:[0,0]});PR.drag={view:h.view,s:vv.pan.slice(),m:[e.clientX,e.clientY],sc:p[2]};}});
  c.addEventListener('pointermove',function(e){var d=PR.drag;if(!d)return;var pr=prState(),dx=e.clientX-d.m[0],dy=e.clientY-d.m[1],rc=c.getBoundingClientRect();
    if(d.text){d.text.x=Math.max(0.02,Math.min(0.98,d.s[0]+dx/rc.width));d.text.y=Math.max(0.02,Math.min(0.98,d.s[1]+dy/rc.height));}
    else if(d.ppan){var rq=prRect('persp',PR.scale);pr.persp.pan=[d.s[0]+dx*d.sc/rq[2],d.s[1]+dy*d.sc/rq[3]];}
    else if(d.persp){pr.persp.az=Math.round((d.s[0]-dx*0.4)*10)/10;pr.persp.el=Math.round(Math.max(-85,Math.min(85,d.s[1]+dy*0.3))*10)/10;prAngSync();}
    else{var k=prK()/PR.scale*d.sc;pr.views[d.view].pan=[d.s[0]-dx*k,d.s[1]+dy*k];}prDraw();});
  c.addEventListener('pointerup',function(){if(PR.drag){PR.drag=null;touch();}});
  c.addEventListener('wheel',function(e){if(PR.out==='png')return;var p=prPt(e),h=prHit(p[0],p[1]);if(!h||h.text)return;e.preventDefault();var pr=prState(),f=e.deltaY<0?1.15:1/1.15,r=prRect(h.view,PR.scale),sx=(p[0]-(r[0]+r[2]/2))/r[2],sy=(p[1]-(r[1]+r[3]/2))/r[3];if(h.view==='persp'){var z0=pr.persp.zoom,z1=Math.max(0.3,Math.min(120,z0*f)),g=z1/z0,pp=pr.persp.pan||[0,0];if(g===1)return;pr.persp.zoom=z1;pr.persp.pan=[sx-(sx-pp[0])*g,sy-(sy-pp[1])*g];}else{var q0=pr.zoom,q1=Math.max(0.25,Math.min(300,q0*f)),gq=q1/q0;if(gq===1)return;var kp=prK()/PR.scale,vv=pr.views[h.view]||(pr.views[h.view]={pan:[0,0]});vv.pan=[vv.pan[0]+sx*r[2]*kp*(1-1/gq),vv.pan[1]-sy*r[3]*kp*(1-1/gq)];pr.zoom=q1;}touch();prDraw();},{passive:false});
  $('#prTitle').oninput=function(){prState().title=$('#prTitle').value;touch();prDraw();};$('#prNote').oninput=function(){prState().note=$('#prNote').value;touch();prDraw();};
  $('#prFrame').onchange=function(){prState().frame=$('#prFrame').checked;touch();prDraw();};document.querySelectorAll('#prSrc button').forEach(function(b){b.onclick=function(){prOpen(b.dataset.v);};});$('#prSpinSee').onchange=function(){prState().spinSee=$('#prSpinSee').checked;touch();prDraw();};$('#prStep').onclick=function(){stepExport(false);};$('#prStep').title=t('prStepTip');$('#prStepB').onclick=function(){stepExport(true);};$('#prStepB').title=t('prStepBTip');$('#prPresent').onchange=function(){prState().present=$('#prPresent').checked;touch();prDraw();};$('#prLegend').onchange=function(){prState().legend=$('#prLegend').checked;touch();prDraw();};$('#prLabels').onchange=function(){prState().labels=$('#prLabels').checked;touch();prDraw();};
  $('#prZin').onclick=function(){prState().zoom*=1.15;touch();prDraw();};$('#prZout').onclick=function(){prState().zoom/=1.15;touch();prDraw();};
  $('#prReset').onclick=function(){var pr=prState();pr.zoom=1;pr.views={front:{pan:[0,0]},side:{pan:[0,0]},top:{pan:[0,0]}};pr.persp={az:45,el:35.26,zoom:1,pan:[0,0]};touch();prAngSync();prDraw();};
  function angSet(az,el){var ps=prState().persp;if(az!==null)ps.az=((az%360)+360)%360;if(el!==null)ps.el=Math.max(-85,Math.min(85,el));touch();prAngSync();prDraw();}
  $('#prAz').onchange=function(){var v=parseFloat($('#prAz').value);if(isFinite(v))angSet(v,null);else prAngSync();};$('#prEl').onchange=function(){var v=parseFloat($('#prEl').value);if(isFinite(v))angSet(null,v);else prAngSync();};
  document.querySelectorAll('#prAngQ button').forEach(function(b){b.onclick=function(){angSet(+b.dataset.az,35.26);};});
  document.querySelectorAll('#prAngK button').forEach(function(b){b.onclick=function(){angSet(null,+b.dataset.el);};});
  document.querySelectorAll('#prA3o button').forEach(function(b){b.onclick=function(){prState().a3o=b.dataset.v;touch();setSeg('prA3o',b.dataset.v);prDraw();};});
  document.querySelectorAll('#prA3v button').forEach(function(b){b.onclick=function(){PR.a3k=b.dataset.v;setSeg('prA3v',PR.a3k);prDraw();};});
  $('#prA3One').onclick=function(){prA3Save(PR.a3k||'persp');};$('#prA3All').onclick=function(){prA3Save('all');};
  $('#prCables').onchange=function(){prState().cables=$('#prCables').checked;touch();prDraw();};
  $('#prAddText').onclick=function(){var pr=prState(),tx={id:uid('tx'),txt:t('prNewText'),x:0.5,y:0.5,size:40,bold:false};pr.texts.push(tx);PR.sel=tx.id;touch();prTexts();prDraw();};
  document.querySelectorAll('#prSty button').forEach(function(b){b.onclick=function(){prState().style=b.dataset.v;touch();prStyle();prDraw();};});
  $('#prHtml').onclick=hxExport;document.querySelectorAll('#prOut button').forEach(function(b){b.onclick=function(){PR.out=b.dataset.v;prStyle();prDraw();};});
  $('#prPng').onclick=function(){if(prState().style==='sch'){scExport('png');return;}var cv=prCompose(1,true);cv.toBlob(function(b){saveFile(safeName(prState().title||P.name)+'-A4.png',b,false);},'image/png');};
  $('#prPdf').onclick=function(){if(prState().style==='sch'){scExport('pdf');return;}var cv=prCompose(1,true);cv.toBlob(function(b){b.arrayBuffer().then(function(buf){saveFile(safeName(prState().title||P.name)+'-A4.pdf',pdfFromJpeg(new Uint8Array(buf),cv.width,cv.height),false);});},'image/jpeg',0.92);};
  $('#prClose').onclick=function(){$('#printModal').hidden=true;PR.useWork=false;if(curPage==='sketch')skRender(true);};}
/* one A4 page holding one JPEG, written by hand (no library) */
function pdfFromJpeg(jpg,w,h,pw,ph){var enc=new TextEncoder(),parts=[],off=0,xref=[];function add(s){var b=typeof s==='string'?enc.encode(s):s;parts.push(b);off+=b.length;}
  var PW=pw||595.28,PH=ph||841.89,content='q '+PW+' 0 0 '+PH+' 0 0 cm /Im0 Do Q';add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  function obj(n,body,stream){xref[n]=off;add(n+' 0 obj\n'+body+(stream?'\nstream\n':'\n'));if(stream){add(stream);add('\nendstream');}add('\nendobj\n');}
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PW+' '+PH+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  obj(4,'<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>',jpg);obj(5,'<< /Length '+content.length+' >>',enc.encode(content));
  var xo=off,s='xref\n0 6\n0000000000 65535 f \n';for(var i=1;i<=5;i++)s+=String(xref[i]).padStart(10,'0')+' 00000 n \n';add(s+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xo+'\n%%EOF\n');
  var out=new Uint8Array(off),p=0;parts.forEach(function(b){out.set(b,p);p+=b.length;});return new Blob([out],{type:'application/pdf'});}

/* ================= print sheet, style B: flat schematic on A3 portrait (front, side, top + a far side view) ================= */
/* drawn as one SVG in mm; each window is a nested svg in world mm, so zoom/pan only change its viewBox */
Object.assign(L,{scHead:['דף להדפסה · A3 לאורך','Print sheet · A3 portrait'],prStyT:['סגנון','Style'],prStyA:['מודל','Model'],prStyB:['סכמה','Schematic'],
  scHelp:['גלגלת או + / − בתוך חלון: זום. גרירה: הזזה. לחיצה כפולה: מבט מלא. החזית, הצד והעל באותו קנה מידה. לחיצה על רכיב במקרא מסתירה אותו.','Wheel or + / − inside a window: zoom. Drag: pan. Double-click: full view. Front, side and top share one scale. Click a part in the legend to hide it.'],
  scShow:['מה מוצג','Show'],scL_skel:['זרועות ושלד','Arms and frame'],scL_shell:['גוף מרכזי','Central body'],scL_ring:['צירי מנוע','Motor axes'],scL_leg:['רגליים ומגלשים','Legs and skids'],scL_zone:['אזורי מדחף','Rotor zones'],scL_flow:['צינורות וכבלים','Hoses and cables'],scL_part:['רכיבים','Parts'],scL_num:['מספרים','Numbers'],scL_ground:['קרקע','Ground'],scL_chev:['חץ חזית','Front arrow'],scL_far:['מבט מרוחק','Far view'],scL_legend:['מקרא רכיבים','Parts legend'],scL_missing:['לא מוצבים','Not placed'],scL_note:['הסבר','Explanation'],scL_key:['מקרא קווים','Line key'],
  scFar:['מבט צד מרוחק · החזית משמאל','Far side view · front on the left'],scFront:['מבט חזית','Front view'],scSide:['מבט צד · החזית משמאל','Side view · front on the left'],scTop:['מבט על · החזית למטה','Top view · front at the bottom'],
  scLegT:['מקרא רכיבים','Parts legend'],scWhyT:['למה הקונפיגורציה הזו טובה','Why this configuration'],scKeyT:['מקרא קווים','Line key'],scMissing:['לא מוצבים: ','Not placed: '],scReset:['איפוס הדף','Reset sheet'],
  scK_skel:['זרועות ושלד','Arms and frame'],scK_shell:['גוף מרכזי (מעטפת רכיבים)','Central body (around the parts)'],scK_ring:['ציר מנוע','Motor axis'],scK_leg:['רגליים ומגלשים','Legs and skids'],scK_zone:['אזור מדחף','Rotor zone'],scK_flow:['צינור או כבל','Hose or cable'],scK_ground:['קרקע','Ground'],scK_main:['הרכיב המרכזי','Main part']});
var SC={W:297,H:420,feet:{},drag:null};
var SC_LAYERS=['shell','skel','ring','zone','leg','ground','flow','part','num','chev','far','legend','missing','note','key'];
var SC_ZONE=/מדחף|פרופלור|רוטור|prop|rotor/i;
var SC_TOK={base:'#e9ece4',frame:'#1b1c1a',outline:'#666b63',accent:'#1c3f8f',flow:'#2f7d4f',ground:'#b7bcb1',text2:'#666b63',ink:'#1b1c1a',mute:'#666b63',line:'#cfd3c8'};
function scState(){var p=prState();if(!p.sch)p.sch={};var s=p.sch;if(!s.hide)s.hide={};if(!s.off)s.off={};if(!s.z)s.z={o:1,far:1};if(!s.c)s.c={};return s;}
function scCol(cat){var h=catHue(cat),y=h>=40&&h<=70;return {f:hslHex(h,y?0.75:0.6,y?0.86:0.92),s:hslHex(h,y?0.7:0.55,y?0.27:0.31)};}
function scAxis(shape){return {cylx:[1,0,0],cyly:[0,1,0],cylz:[0,0,1]}[shape]||null;}
/* everything the sheet needs, in world mm */
function scData(){var items=[],fid=framePartId();
  INST.forEach(function(i){var it=skItem(i.iid);if(!it)return;var p=i.part,sz=psize(p),q=it.q||[0,0,0,1],h=halfExtents(sz,q),ax=scAxis(p.shape),wa=null;
    if(ax){var v=new THREE.Vector3(ax[0],ax[1],ax[2]).applyQuaternion(new THREE.Quaternion(q[0],q[1],q[2],q[3]));wa=[v.x,v.y,v.z];}
    var ax0=ax?ax.indexOf(1):-1,len=ax?sz[ax0]:0,dia=ax?Math.max(sz[(ax0+1)%3],sz[(ax0+2)%3]):0,kind=SC_ZONE.test(p.name||'')?'zone':(ax&&len>12*dia&&len>150?'flow':'part');
    items.push({iid:i.iid,p:p,c:it.p.slice(),lo:[it.p[0]-h[0],it.p[1]-h[1],it.p[2]-h[2]],hi:[it.p[0]+h[0],it.p[1]+h[1],it.p[2]+h[2]],ax:wa,len:len,kind:kind});});
  var nums={},order=[],cats=[];P.parts.forEach(function(p){if(p.id===fid)return;var c=p.cat||'—';if(cats.indexOf(c)<0)cats.push(c);});
  cats.forEach(function(c){P.parts.forEach(function(p){if((p.cat||'—')!==c||p.id===fid)return;var on=items.filter(function(o){return o.p===p;});if(!on.length)return;order.push({p:p,n:on.length,kind:on[0].kind});if(on[0].kind==='part')nums[p.id]=Object.keys(nums).length+1;});});
  var missing=P.parts.filter(function(p){return p.id!==fid&&!items.some(function(o){return o.p===p;});}).map(function(p){return p.name;});
  var main=null,mm=-1;items.forEach(function(o){if(o.kind!=='part')return;var m=pmass(o.p)||0,v=(o.hi[0]-o.lo[0])*(o.hi[1]-o.lo[1])*(o.hi[2]-o.lo[2])/1e9;var sc=m+v;if(sc>mm){mm=sc;main=o.p.id;}});
  var links=[];try{allLinks().forEach(function(l){if((l.kind==='water'||l.kind==='power')&&!l.missing){var a=l.A0||(l.path&&l.path[0]),b=l.B0||(l.path&&l.path[l.path.length-1]);if(a&&b)links.push([a,b]);}});}catch(e){}
  var box=new THREE.Box3();if(shell.n)box.copy(shell.box);items.forEach(function(o){if(o.kind==='flow')return;box.expandByPoint(new THREE.Vector3(o.lo[0],o.lo[1],o.lo[2]));box.expandByPoint(new THREE.Vector3(o.hi[0],o.hi[1],o.hi[2]));});
  if(box.isEmpty())box.set(new THREE.Vector3(-200,-200,-200),new THREE.Vector3(200,200,200));
  /* rotors stacked on one axis (coax) form one group: one arm and one motor axis each */
  var rot=[];items.forEach(function(o){if(o.kind!=='zone')return;var c=[(o.lo[0]+o.hi[0])/2,(o.lo[1]+o.hi[1])/2,(o.lo[2]+o.hi[2])/2],r=Math.max(o.hi[0]-o.lo[0],o.hi[2]-o.lo[2])/2,g=null;
    rot.forEach(function(q){if(Math.hypot(q.c[0]-c[0],q.c[2]-c[2])<0.3*Math.max(r,q.r))g=q;});
    if(g){g.y0=Math.min(g.y0,c[1]);g.y1=Math.max(g.y1,c[1]);g.n++;g.c=[(g.c[0]*(g.n-1)+c[0])/g.n,(g.y0+g.y1)/2,(g.c[2]*(g.n-1)+c[2])/g.n];g.r=Math.max(g.r,r);}else rot.push({c:c,r:r,y0:c[1],y1:c[1],n:1,iid:o.iid});});
  /* central body = parts that are not sitting on a rotor axis (motors), plus a margin */
  var env=null,E=40;items.forEach(function(o){if(o.kind!=='part')return;var cx=(o.lo[0]+o.hi[0])/2,cz=(o.lo[2]+o.hi[2])/2;if(rot.some(function(q){return Math.hypot(q.c[0]-cx,q.c[2]-cz)<0.5*q.r;}))return;
    if(!env)env={lo:o.lo.slice(),hi:o.hi.slice()};else for(var i=0;i<3;i++){env.lo[i]=Math.min(env.lo[i],o.lo[i]);env.hi[i]=Math.max(env.hi[i],o.hi[i]);}});
  if(env){for(var i=0;i<3;i++){env.lo[i]-=E;env.hi[i]+=E;}env.c=[0,1,2].map(function(i){return (env.lo[i]+env.hi[i])/2;});}
  return {items:items,nums:nums,order:order,missing:missing,main:main,links:links,box:box,floor:box.min.y,rot:rot,env:env,feet:env?scFeet(env):null};}
/* lowest points of the frame model, one group per side (left / right of the body): legs and skids */
function scFeet(env){if(!shell.n||shell.role!=='frame'||!shell.T)return null;var key=shell.ver+'|'+Math.round(env.c[0]);if(SC.feet[key]!==undefined)return SC.feet[key];
  var T=shell.T,b=shell.box,lim=b.min.y+0.06*(b.max.y-b.min.y),G=[null,null];
  for(var i=0;i<T.length;i+=3){var y=T[i+1];if(y>lim)continue;var x=T[i],z=T[i+2],k=x<env.c[0]?0:1,g=G[k];if(!g)g=G[k]={sx:0,n:0,z0:z,z1:z};g.sx+=x;g.n++;g.z0=Math.min(g.z0,z);g.z1=Math.max(g.z1,z);}
  var out=G.filter(Boolean).map(function(g){return {x:g.sx/g.n,z0:g.z0,z1:g.z1,y:b.min.y};});
  /* a body that already reaches the floor has no legs */
  if(!out.length||env.lo[1]-b.min.y<20)out=null;SC.feet[key]=out;return out;}
/* view mapping: front (x,-y), side (-z,-y), top (x,z) */
var SCV={front:{h:function(p){return p[0];},v:function(p){return -p[1];},ha:0,va:1,d:2,hs:1},side:{h:function(p){return -p[2];},v:function(p){return -p[1];},ha:2,va:1,d:0,hs:-1},top:{h:function(p){return p[0];},v:function(p){return p[2];},ha:0,va:2,d:1,hs:1}};
SCV.far=SCV.side;
function scLayout(){var M=13.4,W=SC.W-2*M,top=31,bot=SC.H-14.7,gap=8.4,cg=5.9,avail=bot-top-2*gap,h1=avail*27/84,h2=avail*27.5/84,h3=avail*29.5/84,hw=(W-cg)/2,cap=4.6,s=scState(),far=!s.hide.far,R={};
  var y=top;if(far){R.far=[M,y+cap,W,h1-cap];y+=h1+gap;}else{h2+=h1/2+gap/2;h3+=h1/2+gap/2;}
  R.front=[M+hw+cg,y+cap,hw,h2-cap];R.side=[M,y+cap,hw,h2-cap];y+=h2+gap;R.top=[M+hw+cg,y+cap,hw,h3-cap];R.info=[M,y,hw,h3];return R;}
function scBase(D,R){var b=D.box,sz=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3()),ext=function(V){var e=[sz.x,sz.y,sz.z];return [e[V.ha],e[V.va]];},k=0;
  ['front','side','top'].forEach(function(v){var e=ext(SCV[v]),r=R[v];k=Math.max(k,e[0]/(r[2]-10),e[1]/(r[3]-10));});
  var kf=0,top=b.max.y;if(R.far){var e=ext(SCV.side);kf=Math.max(e[0]*1.2/R.far[2],(top-D.floor)*1.35/R.far[3]);}
  var cen={front:[c.x,-c.y],side:[-c.z,-c.y],top:[c.x,c.z],far:[-c.z,-(D.floor+top)/2]};return {k:k,kf:kf,cen:cen};}
function scF(n){return (Math.round(n*100)/100).toString();}
function scEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
/* one window: returns the nested svg */
function scView(v,D,r,k0,cen0,zkey){var s=scState(),V=SCV[v],z=s.z[zkey]||1,k=k0/z,c=s.c[v]||cen0,w=r[2]*k,h=r[3]*k,S=r[2]*k0/1400,K=S/Math.max(z,1),o='',H=s.hide,side=v!=='top';
  var sw=function(n){return scF(n*K);},da=function(a,b){return ' stroke-dasharray="'+sw(a)+' '+sw(b)+'"';};
  var bx=function(lo,hi,cls,rx,st,dd){var x0=Math.min(V.h(lo),V.h(hi)),y0=Math.min(V.v(lo),V.v(hi));return '<rect class="'+cls+'" x="'+scF(x0)+'" y="'+scF(y0)+'" width="'+scF(Math.abs(V.h(hi)-V.h(lo)))+'" height="'+scF(Math.abs(V.v(hi)-V.v(lo)))+'" rx="'+sw(rx)+'" stroke-width="'+sw(st)+'"'+dd+'/>';},ln=function(a,b,cls,st,dd){return '<path class="'+cls+'" d="M'+scF(V.h(a))+' '+scF(V.v(a))+' L'+scF(V.h(b))+' '+scF(V.v(b))+'" stroke-width="'+sw(st)+'"'+(dd||'')+'/>';},E=D.env,F=D.feet;
  /* legs and skids first, under everything */
  if(!H.leg&&E&&F)F.forEach(function(f){var dd=da(20,14),xl=Math.max(E.lo[0],Math.min(E.hi[0],f.x)),zc=(f.z0+f.z1)/2,zh=Math.min((E.hi[2]-E.lo[2])*0.3,(f.z1-f.z0)/2);
    if(v==='top'){if(f.z1-f.z0>20)o+=ln([f.x,f.y,f.z0],[f.x,f.y,f.z1],'leg',10,dd);return;}
    if(v==='front')o+=ln([xl,E.lo[1],zc],[f.x,f.y,zc],'leg',10,dd);
    else{[zc-zh,zc+zh].forEach(function(zz){o+=ln([f.x,E.lo[1],zz],[f.x,f.y,zz],'leg',10,dd);});if(f.z1-f.z0>20)o+=ln([f.x,f.y,f.z0],[f.x,f.y,f.z1],'leg',10,dd);}});
  /* central body: the dashed envelope around the parts; a real product shell keeps its own outline */
  if(!H.shell){if(shell.n&&shell.role!=='frame'){var b=shell.box,lo=[b.min.x,b.min.y,b.min.z],hi=[b.max.x,b.max.y,b.max.z],x0=Math.min(V.h(lo),V.h(hi)),y0=Math.min(V.v(lo),V.v(hi));o+='<rect class="shell" x="'+scF(x0)+'" y="'+scF(y0)+'" width="'+scF(Math.abs(V.h(hi)-V.h(lo)))+'" height="'+scF(Math.abs(V.v(hi)-V.v(lo)))+'" rx="'+sw(40)+'" stroke-width="'+sw(5)+'"'+da(16,12)+'/>';}else if(E)o+=bx(E.lo,E.hi,'shell',45,5,da(16,12));}
  /* arms from the body centre to each rotor axis, and the motor axis itself */
  if(!H.skel&&E)D.rot.forEach(function(q){o+=ln(E.c,q.c,'skel',22);});
  if(!H.ring)D.rot.forEach(function(q){if(v==='top')o+='<circle class="ring" cx="'+scF(V.h(q.c))+'" cy="'+scF(V.v(q.c))+'" r="'+sw(35)+'" stroke-width="'+sw(8)+'"/>';else{var a=[q.c[0],q.y0-25,q.c[2]],b2=[q.c[0],q.y1+25,q.c[2]];o+=ln(a,b2,'ring',16);}});
  if(!H.zone)D.items.forEach(function(it){if(it.kind!=='zone'||s.off[it.p.id])return;var lo=it.lo,hi=it.hi,x0=Math.min(V.h(lo),V.h(hi)),y0=Math.min(V.v(lo),V.v(hi)),ww=Math.abs(V.h(hi)-V.h(lo)),hh=Math.abs(V.v(hi)-V.v(lo));
    if(it.ax&&Math.abs(it.ax[V.d])>0.7){var rr=Math.max(it.len,Math.max(ww,hh))/2;o+='<circle class="zone" cx="'+scF(x0+ww/2)+'" cy="'+scF(y0+hh/2)+'" r="'+scF(Math.max(ww,hh)/2)+'" stroke-width="'+sw(5)+'"'+da(22,14)+'/>';}
    else if(it.ax&&side&&Math.abs(it.ax[1])>0.7){o+='<path class="zline" d="M'+scF(x0)+' '+scF(y0+hh/2)+' H'+scF(x0+ww)+'" stroke-width="'+sw(9)+'"/>';}
    else o+='<rect class="zone" x="'+scF(x0)+'" y="'+scF(y0)+'" width="'+scF(ww)+'" height="'+scF(hh)+'" rx="'+sw(30)+'" stroke-width="'+sw(5)+'"'+da(22,14)+'/>';});
  if(!H.ground&&side)o+='<path class="ground" d="M'+scF(c[0]-w)+' '+scF(-D.floor)+' H'+scF(c[0]+w)+'" stroke-width="'+sw(6)+'"/>';
  if(!H.flow){var fl=function(a,b,soft){var A=[V.h(a),V.v(a)],B=[V.h(b),V.v(b)],L=Math.hypot(B[0]-A[0],B[1]-A[1]);if(L<1)return '';var p='M'+scF(A[0])+' '+scF(A[1])+(soft&&side?' Q'+scF((A[0]+B[0])/2)+' '+scF((A[1]+B[1])/2+0.12*L)+' ':' L')+scF(B[0])+' '+scF(B[1]);return '<path class="flow" d="'+p+'" stroke-width="'+sw(13)+'"/>';};
    D.items.forEach(function(it){if(it.kind!=='flow'||s.off[it.p.id])return;var a=[0,1,2].map(function(i){return it.c[i]-it.ax[i]*it.len/2;}),b=[0,1,2].map(function(i){return it.c[i]+it.ax[i]*it.len/2;}),d0=Math.hypot(a[0]-D.box.getCenter(new THREE.Vector3()).x,a[2]-D.box.getCenter(new THREE.Vector3()).z),d1=Math.hypot(b[0]-D.box.getCenter(new THREE.Vector3()).x,b[2]-D.box.getCenter(new THREE.Vector3()).z),e=d0<d1?a:b;
      o+=fl(a,b,true)+'<circle class="flowdot" cx="'+scF(V.h(e))+'" cy="'+scF(V.v(e))+'" r="'+sw(21)+'"/>';});
    D.links.forEach(function(l){o+=fl(l[0],l[1],false)+'<circle class="flowdot" cx="'+scF(V.h(l[0]))+'" cy="'+scF(V.v(l[0]))+'" r="'+sw(15)+'"/>';});}
  if(!H.part){var di=V.d,sg=v==='front'?1:(v==='top'?1:1),parts=D.items.filter(function(it){return it.kind==='part'&&!s.off[it.p.id];}).sort(function(a,b){return v==='top'?a.hi[1]-b.hi[1]:(v==='front'?a.hi[2]-b.hi[2]:a.hi[0]-b.hi[0]);});
    parts.forEach(function(it){var col=scCol(it.p.cat),lo=it.lo,hi=it.hi,x0=Math.min(V.h(lo),V.h(hi)),y0=Math.min(V.v(lo),V.v(hi)),ww=Math.abs(V.h(hi)-V.h(lo)),hh=Math.abs(V.v(hi)-V.v(lo)),cx=x0+ww/2,cy=y0+hh/2,main=it.p.id===D.main,st=' fill="'+col.f+'" stroke="'+col.s+'" stroke-width="'+sw(main?12:4)+'"';
      if(it.ax&&Math.abs(it.ax[di])>0.9)o+='<circle class="part" cx="'+scF(cx)+'" cy="'+scF(cy)+'" r="'+scF(Math.max(ww,hh)/2)+'"'+st+'/>';else o+='<rect class="part" x="'+scF(x0)+'" y="'+scF(y0)+'" width="'+scF(ww)+'" height="'+scF(hh)+'" rx="'+sw(6)+'"'+st+'/>';
      if(!H.num&&D.nums[it.p.id]){var fs=Math.min(46*K,Math.max(26*K,0.8*Math.min(ww,hh)));o+='<text class="num" x="'+scF(cx)+'" y="'+scF(cy+fs*0.35)+'" font-size="'+scF(fs)+'" fill="'+col.s+'">'+D.nums[it.p.id]+'</text>';}});}
  return '<rect class="scbg" data-v="'+v+'" x="'+scF(r[0])+'" y="'+scF(r[1])+'" width="'+scF(r[2])+'" height="'+scF(r[3])+'" rx="2.6" fill="'+SC_TOK.base+'"/><svg class="scwin" data-v="'+v+'" x="'+scF(r[0])+'" y="'+scF(r[1])+'" width="'+scF(r[2])+'" height="'+scF(r[3])+'" viewBox="'+scF(c[0]-w/2)+' '+scF(c[1]-h/2)+' '+scF(w)+' '+scF(h)+'" overflow="hidden" pointer-events="all">'+o+'</svg>';}
function scChev(v,r){var x=r[0]+3,y=r[1]+r[3]-9,p;if(v==='top')p='M'+(x+0.5)+' '+(y+2)+' l3 3 l3 -3';else if(v==='front')p='M'+(x+0.6)+' '+(y+3.5)+' a2.9 2.9 0 1 0 5.8 0 a2.9 2.9 0 1 0 -5.8 0 M'+(x+3.5)+' '+(y+3.5)+' h.01';else p='M'+(x+5)+' '+(y+0.5)+' l-3 3 l3 3';return '<path d="'+p+'" fill="none" stroke="'+SC_TOK.text2+'" stroke-width=".55" stroke-linecap="round" stroke-linejoin="round"/>';}
function scWrap(x,txt,w,size,weight){if(!SC.mx)SC.mx=document.createElement('canvas').getContext('2d');var m=SC.mx;m.font=(weight||400)+' '+(size*10)+'px Heebo, Arial, sans-serif';var lines=[];String(txt||'').split('\n').forEach(function(par){var ln='';par.split(/\s+/).filter(Boolean).forEach(function(wd){var t2=ln?ln+' '+wd:wd;if(m.measureText(t2).width/10>w&&ln){lines.push(ln);ln=wd;}else ln=t2;});lines.push(ln);});return lines;}
/* o.a is physical: 'right' | 'left' | 'middle'; SVG anchors follow the text direction */
function scText(x,y,s,size,o){o=o||{};var rtl=lang==='he',ph=o.a||(rtl?'right':'left'),an=ph==='middle'?'middle':((ph==='right')===rtl?'start':'end');return '<text x="'+scF(x)+'" y="'+scF(y)+'" font-size="'+size+'" font-weight="'+(o.w||400)+'" fill="'+(o.c||SC_TOK.ink)+'" text-anchor="'+an+'" direction="'+(rtl?'rtl':'ltr')+'"'+(o.attr||'')+'>'+scEsc(s)+'</text>';}
function scKeyItems(){return [['shell','<rect x=".5" y=".2" width="9" height="3.6" rx="1.2" fill="'+SC_TOK.outline+'" fill-opacity=".06" stroke="'+SC_TOK.outline+'" stroke-width=".35" stroke-dasharray="1.1 .8"/>'],['zone','<circle cx="5" cy="2" r="2" fill="'+SC_TOK.accent+'" fill-opacity=".07" stroke="'+SC_TOK.accent+'" stroke-width=".35" stroke-dasharray="1.2 .8"/>'],['skel','<path d="M0 2 H10" stroke="'+SC_TOK.frame+'" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>'],['ring','<circle cx="5" cy="2" r="1.3" fill="'+SC_TOK.base+'" stroke="'+SC_TOK.frame+'" stroke-width=".45"/>'],['flow','<path d="M0 2 H8" stroke="'+SC_TOK.flow+'" stroke-width=".9" stroke-linecap="round"/><circle cx="9" cy="2" r="1.1" fill="'+SC_TOK.flow+'"/>'],['leg','<path d="M0 2 H10" stroke="'+SC_TOK.frame+'" stroke-width=".6" stroke-dasharray="1.4 1" stroke-linecap="round"/>'],['main','<rect x="1.5" y=".2" width="7" height="3.6" rx=".6" fill="#fff" stroke="'+SC_TOK.ink+'" stroke-width=".8"/>'],['ground','<path d="M0 3.4 H10" stroke="'+SC_TOK.ground+'" stroke-width=".5"/>']];}
function scCss(){return '.shell{fill:'+SC_TOK.outline+';fill-opacity:.06;stroke:'+SC_TOK.outline+'}.zone{fill:'+SC_TOK.accent+';fill-opacity:.07;stroke:'+SC_TOK.accent+'}.zline{stroke:'+SC_TOK.accent+';stroke-opacity:.75;stroke-linecap:round;fill:none}.skel{stroke:'+SC_TOK.frame+';stroke-opacity:.55;stroke-linecap:round;fill:none}.ring{fill:'+SC_TOK.base+';stroke:'+SC_TOK.frame+';stroke-linecap:round}.leg{stroke:'+SC_TOK.frame+';stroke-linecap:round;fill:none}.flow{stroke:'+SC_TOK.flow+';stroke-linecap:round;fill:none}.flowdot{fill:'+SC_TOK.flow+'}.ground{stroke:'+SC_TOK.ground+';stroke-linecap:round;fill:none}.part{fill-opacity:.88;stroke-linejoin:round}.num{font-weight:500;text-anchor:middle}text{font-family:Heebo,Arial,sans-serif}';}
function scSheet(forExport){var D=scData(),R=scLayout(),B=scBase(D,R),s=scState(),H=s.hide,pr=prState(),rtl=lang==='he',o='',M=13.4,xr=rtl?SC.W-M:M;
  o+='<rect width="'+SC.W+'" height="'+SC.H+'" fill="#fff"/>';
  o+=scText(xr,22.5,pr.title||P.name,8,{w:600});o+='<path d="M'+M+' 27 H'+(SC.W-M)+'" stroke="'+SC_TOK.ink+'" stroke-width=".35"/>';
  var cap=function(r,key,zk){var t1=scText(rtl?r[0]+r[2]:r[0],r[1]-1.3,t(key),3,{c:SC_TOK.mute});var z=s.z[zk]||1;if(Math.abs(z-1)>0.01)t1+=scText(rtl?r[0]:r[0]+r[2],r[1]-1.3,'×'+z.toFixed(1),3,{c:SC_TOK.mute,a:rtl?'left':'right'});return t1;};
  if(R.far){o+=cap(R.far,'scFar','far')+scView('far',D,R.far,B.kf,B.cen.far,'far');if(!H.chev)o+=scChev('far',R.far);}
  [['front','scFront'],['side','scSide'],['top','scTop']].forEach(function(a){o+=cap(R[a[0]],a[1],'o')+scView(a[0],D,R[a[0]],B.k,B.cen[a[0]],'o');if(!H.chev)o+=scChev(a[0],R[a[0]]);});
  /* info column: legend, why, line key */
  var I=R.info,x1=rtl?I[0]+I[2]:I[0],y=I[1]+1,head=function(key){var h1=scText(x1,y+3.4,t(key),3.6,{w:700})+'<path d="M'+I[0]+' '+scF(y+5)+' H'+(I[0]+I[2])+'" stroke="'+SC_TOK.line+'" stroke-width=".25"/>';y+=8;return h1;};
  if(!H.legend&&D.order.length){o+=head('scLegT');var rows=[];var lastCat=null;D.order.forEach(function(e){var c=e.p.cat||'—';if(c!==lastCat){rows.push({cat:c});lastCat=c;}rows.push(e);});
    var half=Math.ceil(rows.length/2);if(rows[half]&&rows[half].cat===undefined)for(var j=half;j>0;j--){if(rows[j].cat!==undefined){half=j;break;}}
    var cw=(I[2]-5)/2,rh=4.6,maxRows=Math.max(half,rows.length-half);[rows.slice(0,half),rows.slice(half)].forEach(function(col,ci){var cx0=rtl?(ci?I[0]+cw:I[0]+I[2]):(ci?I[0]+cw+5:I[0]),yy=y;
      col.forEach(function(e){if(e.cat!==undefined){var cc=scCol(e.cat);o+=scText(cx0,yy+3.2,e.cat,3.1,{w:700,c:cc.s});yy+=rh;return;}var cc2=scCol(e.p.cat),off=!!s.off[e.p.id],tx=rtl?cx0-4.2:cx0,ga=' data-p="'+scEsc(e.p.id)+'" class="sclg"'+(off?' opacity=".3"':'');
        if(off&&forExport)return;o+='<g'+ga+' style="cursor:pointer">';
        if(e.kind==='zone')o+='<circle cx="'+scF(tx+2.1)+'" cy="'+scF(yy+2.1)+'" r="1.9" fill="'+SC_TOK.accent+'" fill-opacity=".07" stroke="'+SC_TOK.accent+'" stroke-width=".3" stroke-dasharray="1 .7"/>';
        else if(e.kind==='flow')o+='<path d="M'+scF(tx+0.4)+' '+scF(yy+1.9)+' h3.4" stroke="'+SC_TOK.flow+'" stroke-width="1.1" stroke-linecap="round"/>';
        else o+='<rect x="'+scF(tx)+'" y="'+scF(yy)+'" width="4.2" height="4.2" rx="1.2" fill="'+cc2.f+'" stroke="'+cc2.s+'" stroke-width=".26"/><text x="'+scF(tx+2.1)+'" y="'+scF(yy+3.05)+'" font-size="2.6" font-weight="500" fill="'+cc2.s+'" text-anchor="middle">'+(D.nums[e.p.id]||'')+'</text>';
        o+=scText(rtl?tx-1.6:tx+5.8,yy+3.15,e.p.name+(e.n>1?' ×'+e.n:''),3,{c:off?SC_TOK.mute:SC_TOK.ink,attr:off?' text-decoration="line-through"':''})+'</g>';yy+=rh;});});
    y+=maxRows*rh+1;if(!H.missing&&D.missing.length){scWrap(0,t('scMissing')+D.missing.join(', '),I[2],2.8).slice(0,3).forEach(function(l){o+=scText(x1,y+2.8,l,2.8,{c:SC_TOK.mute});y+=3.8;});}y+=3;}
  var keyH=H.key?0:31;
  if(!H.note){o+=head('scWhyT');var room=Math.max(1,Math.floor((I[1]+I[3]-keyH-y)/5.2));scWrap(0,pr.note||'',I[2],3.3).slice(0,room).forEach(function(l){o+=scText(x1,y+3.4,l,3.3);y+=5.2;});}
  if(!H.key){y=I[1]+I[3]-keyH+2;o+=head('scKeyT');var K=scKeyItems();
    K.forEach(function(k1,i){var cx=i%2,ry=y+Math.floor(i/2)*5,bx=rtl?(cx?I[0]+I[2]/2-11:I[0]+I[2]-11):(cx?I[0]+I[2]/2:I[0]);o+='<g transform="translate('+scF(bx)+' '+scF(ry)+')">'+k1[1]+'</g>'+scText(rtl?bx-1.6:bx+12,ry+3.1,t('scK_'+k1[0]),2.8);});}
  var css=scCss();
  return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 '+SC.W+' '+SC.H+'" width="'+SC.W+'mm" height="'+SC.H+'mm"><style>'+css+'</style>'+o+'</svg>';}
function scDraw(){var host=$('#prSch');if(!host)return;host.innerHTML=scSheet(false);var sv=host.firstChild,avail=Math.max(380,window.innerHeight*0.96-150);sv.style.height=avail+'px';sv.style.width=(avail*SC.W/SC.H)+'px';sv.style.display='block';sv.style.background='#fff';
  host.querySelectorAll('.sclg').forEach(function(g){g.addEventListener('click',function(){var s=scState(),id=g.getAttribute('data-p');s.off[id]=!s.off[id];touch();scDraw();});});}
function scWin(e){var tg=e.target;if(!tg||!tg.closest)return null;var w=tg.closest('svg.scwin');if(w)return w;var b=tg.closest('.scbg');return b?$('#prSch svg.scwin[data-v="'+b.getAttribute('data-v')+'"]'):null;}
function scPt(w,e){var m=w.getScreenCTM();if(!m)return null;var p=w.ownerSVGElement?w.ownerSVGElement.createSVGPoint():w.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(m.inverse());return [p.x,p.y];}
function scVB(w){return w.getAttribute('viewBox').split(/\s+/).map(Number);}
function scZoom(w,f,pt){var s=scState(),v=w.getAttribute('data-v'),zk=v==='far'?'far':'o',z0=s.z[zk]||1,z1=Math.max(0.4,Math.min(12,z0*f));if(z1===z0)return;
  document.querySelectorAll('#prSch svg.scwin').forEach(function(u){var uv=u.getAttribute('data-v');if((uv==='far')!==(v==='far'))return;var vb=scVB(u),c=[vb[0]+vb[2]/2,vb[1]+vb[3]/2],p=(u===w&&pt)?pt:c;s.c[uv]=[p[0]+(c[0]-p[0])*z0/z1,p[1]+(c[1]-p[1])*z0/z1];});
  s.z[zk]=z1;touch();scDraw();}
function scBind(){var host=$('#prSch');if(!host||host._b)return;host._b=1;
  host.addEventListener('wheel',function(e){var w=scWin(e);if(!w)return;e.preventDefault();scZoom(w,Math.exp(-e.deltaY*0.0015),scPt(w,e));},{passive:false});
  host.addEventListener('pointerdown',function(e){var w=scWin(e);if(!w||e.button!==0)return;var m=w.getScreenCTM();if(!m)return;var vb=scVB(w);SC.drag={v:w.getAttribute('data-v'),x:e.clientX,y:e.clientY,s:m.a,c:[vb[0]+vb[2]/2,vb[1]+vb[3]/2]};host.setPointerCapture(e.pointerId);});
  host.addEventListener('pointermove',function(e){var d=SC.drag;if(!d)return;scState().c[d.v]=[d.c[0]-(e.clientX-d.x)/d.s,d.c[1]-(e.clientY-d.y)/d.s];scDraw();});
  host.addEventListener('pointerup',function(){if(SC.drag){SC.drag=null;touch();}});host.addEventListener('pointercancel',function(){SC.drag=null;});
  host.addEventListener('dblclick',function(e){var w=scWin(e);if(!w)return;var s=scState(),far=w.getAttribute('data-v')==='far';s.z[far?'far':'o']=1;(far?['far']:['front','side','top']).forEach(function(v){delete s.c[v];});touch();scDraw();});}
function scExport(kind){var str=scSheet(true),img=new Image(),Wp=3508,Hp=4961;img.onload=function(){var cv=document.createElement('canvas');cv.width=Wp;cv.height=Hp;var x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,Wp,Hp);x.drawImage(img,0,0,Wp,Hp);var nm=safeName(prState().title||P.name)+'-A3';
    if(kind==='png')cv.toBlob(function(b){saveFile(nm+'.png',b,false);},'image/png');else cv.toBlob(function(b){b.arrayBuffer().then(function(buf){saveFile(nm+'.pdf',pdfFromJpeg(new Uint8Array(buf),Wp,Hp,841.89,1190.55),false);});},'image/jpeg',0.92);};
  img.onerror=function(){console.error('sch export: svg image failed');toast('PNG/PDF ✕');};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(str.replace('width="297mm" height="420mm"','width="'+Wp+'" height="'+Hp+'"'));}
/* side panel for style B */
function scPanel(){var box=$('#prSchSide');if(!box)return;box.textContent='';var s=scState();box.appendChild(el('p','fine',t('scHelp')));var lab=el('span','lab',t('scShow'));box.appendChild(lab);var wrap=el('div','row');wrap.style.flexWrap='wrap';
  SC_LAYERS.forEach(function(k){var l=el('label','row fine');l.style.flexWrap='nowrap';var cb=el('input');cb.type='checkbox';cb.style.width='auto';cb.checked=!s.hide[k];cb.onchange=function(){s.hide[k]=!cb.checked;touch();scDraw();};l.appendChild(cb);l.appendChild(el('span','',t('scL_'+k)));wrap.appendChild(l);});box.appendChild(wrap);
  box.appendChild(btn('small',t('scReset'),function(){var p=prState();delete p.sch;touch();scPanel();scDraw();}));}
/* model style: blocks or STEP, colours, which parts */
function prModelPanel(){var box=$('#prModelSide');if(!box)return;box.textContent='';var pr=prState();
  var seg=function(lab,vals,cur,on){var r=el('div','row');r.appendChild(el('span','lab',t(lab)));var sg=el('span','seg');vals.forEach(function(v){var b=el('button','',t(v[1]));b.type='button';b.dataset.v=v[0];b.setAttribute('aria-pressed',String(cur===v[0]));if(cur===v[0])b.classList.add('on');b.onclick=function(){on(v[0]);prModelPanel();prDraw();};sg.appendChild(b);});r.appendChild(sg);box.appendChild(r);};
  seg('prModeT',[['detail','skModeD'],['block','skModeB']],SK.mode,function(v){SK.mode=v;});
  seg('prColT',[['cat','skColCat'],['part','skColPart']],SK.colMode,function(v){SK.colMode=v;});
  var fid=framePartId(),seen={},rows=[];INST.forEach(function(i){if(!skItem(i.iid)||i.part.id===fid||seen[i.part.id])return;seen[i.part.id]=1;rows.push(i.part);});
  if(!rows.length)return;box.appendChild(el('span','lab',t('prPartsT')));var wrap=el('div','prparts'),last=null;
  rows.sort(function(a,b){return String(a.cat||'').localeCompare(String(b.cat||''));}).forEach(function(p){if((p.cat||'—')!==last){last=p.cat||'—';wrap.appendChild(el('b','fine',last));}
    var l=el('label','row fine');l.style.flexWrap='nowrap';var cb=el('input');cb.type='checkbox';cb.style.width='auto';cb.checked=!pr.off[p.id];cb.onchange=function(){if(cb.checked)delete pr.off[p.id];else pr.off[p.id]=1;touch();prDraw();};
    var sw=el('span','sw');sw.style.background=skColor(p);l.appendChild(cb);l.appendChild(sw);l.appendChild(el('span','',p.name));wrap.appendChild(l);});box.appendChild(wrap);}
function prStyle(){var pr=prState(),hx=PR.out==='html',pg=PR.out==='png';setSeg('prOut',PR.out);$('#prHxWrap').hidden=!hx;$('#prHxNote').hidden=!hx;$('#prStyRow').hidden=hx||pg;$('#prHtml').hidden=!hx;$('#prPng').hidden=true;$('#prPdf').hidden=hx||pg;$('#prStep').hidden=hx||pg;$('#prStepB').hidden=hx||pg;
  document.querySelectorAll('#printModal .prG').forEach(function(e){e.hidden=!pg;});$('#prCables').closest('label').hidden=hx;
  if(pg){var hd1=document.querySelector('#printModal [data-t="prHead"]');if(hd1)hd1.textContent=t('prOutG');document.querySelectorAll('#printModal .prA').forEach(function(e){e.hidden=false;});document.querySelectorAll('#printModal .prP,#printModal .prH').forEach(function(e){e.hidden=true;});document.querySelectorAll('#printModal .prPG').forEach(function(e){e.hidden=false;});$('#prCanvas').hidden=false;$('#prSch').hidden=true;$('#prSchSide').hidden=true;prModelPanel();return;}
  if(hx){var hd0=document.querySelector('#printModal [data-t="prHead"]');if(hd0)hd0.textContent=t('prOutH');document.querySelectorAll('#printModal .prA').forEach(function(e){e.hidden=false;});document.querySelectorAll('#printModal .prP').forEach(function(e){e.hidden=true;});document.querySelectorAll('#printModal .prH').forEach(function(e){e.hidden=false;});$('#prCanvas').hidden=true;$('#prSch').hidden=true;$('#prSchSide').hidden=true;prModelPanel();return;}
  document.querySelectorAll('#printModal .prP').forEach(function(e){e.hidden=false;});document.querySelectorAll('#printModal .prH').forEach(function(e){e.hidden=true;});
  var b=pr.style==='sch',hd=document.querySelector('#printModal [data-t="prHead"]');if(hd)hd.textContent=t(b?'scHead':'prHead');setSeg('prSty',b?'sch':'model');document.querySelectorAll('#printModal .prA').forEach(function(e){e.hidden=b;});$('#prCanvas').hidden=b;$('#prSch').hidden=!b;$('#prSchSide').hidden=!b;if(!b)prModelPanel();
  if(b){scBind();scPanel();scDraw();}}

/* ================= 2D sketch page: three drawing views (front / side / top) to play with positions freely ================= */
/* each view shows two axes of the same 3D position, so a part moved in one view moves in the others; the frame hides what is behind it */
var SK={mode:'detail',colMode:'part',gcache:{},zoom:1,pan:[0,0,0],rows:[],sel:null,k:1,drag:null,ghost:true,links:true,base:true,lock:true,hist:[],hi:-1,built:false,ver:-1};
var SKV=[{v:'front',u:[1,0,0],w:[0,1,0],d:[0,0,1],lab:'vFront'},{v:'side',u:[0,0,-1],w:[0,1,0],d:[1,0,0],lab:'vSide'},{v:'top',u:[1,0,0],w:[0,0,-1],d:[0,1,0],lab:'vTop'}];
function skState(){if(!P.sketch||typeof P.sketch!=='object')P.sketch={items:{}};if(!P.sketch.items)P.sketch.items={};return P.sketch;}
function skItem(iid){if(PR.useWork){var w=P.work.items[iid];return w&&w.on&&w.p?w:null;}var it=skState().items[iid];return it&&it.on?it:null;}
function skBox(){var b=new THREE.Box3();if(shell.n)b.copy(shell.box);INST.forEach(function(i){var it=skItem(i.iid);if(!it)return;var h=halfExtents(psize(i.part),it.q);b.expandByPoint(new THREE.Vector3(it.p[0]-h[0],it.p[1]-h[1],it.p[2]-h[2]));b.expandByPoint(new THREE.Vector3(it.p[0]+h[0],it.p[1]+h[1],it.p[2]+h[2]));});
  if(b.isEmpty())b.set(new THREE.Vector3(-400,0,-400),new THREE.Vector3(400,400,400));return b;}
function dot3(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function skPush(){var s=JSON.stringify(skState());if(SK.hist[SK.hi]!==s){SK.hist=SK.hist.slice(0,SK.hi+1);SK.hist.push(s);if(SK.hist.length>80)SK.hist.shift();SK.hi=SK.hist.length-1;}touch();}
function skUndo(d){var n=SK.hi+d;if(n<0||n>=SK.hist.length)return;SK.hi=n;P.sketch=JSON.parse(SK.hist[n]);if(SK.sel&&!skItem(SK.sel))SK.sel=null;skRender(true);}
function skBuild(){var host=$('#skViews');host.textContent='';SK.rows.forEach(function(r){r.ren.dispose();});SK.rows=[];
  SKV.forEach(function(V){var cell=el('div','skcellv'),lab=el('div','sklab',t(V.lab));cell.appendChild(lab);var vw=el('div','skview'),cv=document.createElement('canvas');vw.appendChild(cv);var ax=document.createElementNS('http://www.w3.org/2000/svg','svg');ax.setAttribute('class','skax');ax.setAttribute('viewBox','0 0 16 16');ax.setAttribute('aria-hidden','true');vw.appendChild(ax);vw.dataset.v=V.v;cell.appendChild(vw);host.appendChild(cell);
    var ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});ren.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ren.autoClear=false;
    var cam=new THREE.OrthographicCamera(-1,1,1,-1,1,40000);var r={V:V,view:vw,cv:cv,ren:ren,cam:cam,ax:ax};SK.rows.push(r);
    cv.addEventListener('pointerdown',function(e){skDown(r,e);});
    cv.addEventListener('wheel',function(e){e.preventDefault();skZoomAt(r,e.clientX,e.clientY,e.deltaY<0?1.15:1/1.15);},{passive:false});});
  SK.built=true;}
/* every part its own colour (golden-angle hues) so a legend can name it; or the category colour as in 3D */
/* category -> hue by keywords in its name (Hebrew or English); unknown names get a hue from a hash of the name */
var CAT_FAM=[[/תנוע|הנע|יציב|מנוע|motion|propul|motor|flight/i,48],[/אנרג|חשמל|כוח|סוללה|power|energy|electr|batter/i,26],[/תקשור|שליט|מחשב|בקר|comm|control|comput|radio/i,220],[/ניווט|חיישן|חישה|navig|sensor|sensing/i,275],[/מים|לחץ|משאב|צינור|water|pressure|pump|hydra|fluid/i,192],[/ניקוי|ריסוס|שטיפ|clean|spray|wash/i,325],[/מבנה|אטימ|שלד|מסגר|struct|frame|seal|housing/i,130]];
var CAT_SPARE=[0,165,95,245,15,300,75,205];
function catHue(cat){var c=String(cat||'—');for(var i=0;i<CAT_FAM.length;i++)if(CAT_FAM[i][0].test(c))return CAT_FAM[i][1];var hs=0;for(var j=0;j<c.length;j++)hs=(hs*31+c.charCodeAt(j))>>>0;return CAT_SPARE[hs%CAT_SPARE.length];}
function hslHex(h,s,l){var c=new THREE.Color();c.setHSL(h/360,s,l);return '#'+c.getHexString();}
function partColor(p){var fid=framePartId(),L=P.parts.filter(function(q){return q.id!==fid&&(q.cat||'—')===(p.cat||'—');}),ix=Math.max(0,L.indexOf(p)),n=L.length,hu=catHue(p.cat),y=hu>=40&&hu<=70,lo=y?0.34:0.30,hi=y?0.62:0.64,l=n<2?(lo+hi)/2-0.05:lo+ix*((hi-lo)/(n-1));return hslHex(hu,y?0.85:0.66,l);}
/* dark or white text, whichever reads better on this colour */
function textOn(hex){var v=[1,3,5].map(function(i){var c=parseInt(hex.substr(i,2),16)/255;return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4);}),Y=0.2126*v[0]+0.7152*v[1]+0.0722*v[2];return 1.05/(Y+0.05)>=(Y+0.05)/0.061?'#ffffff':'#1b1c1a';}
function skColor(p){return SK.colMode==='part'?partColor(p):catColor(p.cat);}
function skGeo(p){var key=p.id+'|'+SK.mode+'|'+(p.mesh?p.mesh.id+p.mesh.unit+p.mesh.up+p.mesh.turn:'')+'|'+p.size.join(',')+p.shape,c=SK.gcache[key];if(c)return c;var g;
  if(SK.mode==='detail'&&p.mesh&&geo[p.mesh.id])g=transformGeo(geo[p.mesh.id],p.mesh,true);
  else{var s=psize(p),ca=cylAxis(p);if(ca>=0){var rad=Math.max(s[(ca+1)%3],s[(ca+2)%3])/2;g=new THREE.CylinderGeometry(rad,rad,s[ca],32);if(ca===0)g.rotateZ(PI/2);else if(ca===2)g.rotateX(PI/2);}else g=new THREE.BoxGeometry(s[0],s[1],s[2]);}
  c={g:g,e:g.attributes.position.count<300000?new THREE.EdgesGeometry(g,SK.mode==='detail'&&p.mesh?35:30):null};SK.gcache[key]=c;return c;}
function skScene(o){o=o||{};var sc=new THREE.Scene(),gh=new THREE.Scene(),meshes=[],MAT=o.shaded?THREE.MeshLambertMaterial:THREE.MeshBasicMaterial;if(o.shaded){sc.add(new THREE.AmbientLight(0xffffff,0.62));var dl=new THREE.DirectionalLight(0xffffff,0.55);dl.position.set(0.5,1,0.7);sc.add(dl);var dl2=new THREE.DirectionalLight(0xffffff,0.2);dl2.position.set(-0.6,0.3,-0.8);sc.add(dl2);}
  /* the base (frame part or shell) can be hidden in the sketch views; print keeps its own frame switch */
  var noBase=!o.pr&&SK.base===false,bid=noBase?framePartId():null;
  if(shell.n&&!o.noFrame&&!noBase){var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(shell.T,3));
    if(o.shaded&&!SK.fnorm){SK.fnorm=1;}var fg=g;if(o.shaded){fg=g.clone();fg.computeVertexNormals();}var fm=new THREE.Mesh(fg,new MAT({color:o.shaded?'#e4e6e0':new THREE.Color(theme.viewport||'#ffffff').lerp(new THREE.Color('#ffffff'),0.6),side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1}));sc.add(fm);
    if(!SK.edges||SK.edgesVer!==shell.ver){SK.edges=new THREE.EdgesGeometry(g,28);SK.edgesVer=shell.ver;}sc.add(new THREE.LineSegments(SK.edges,new THREE.LineBasicMaterial({color:theme.ink})));}
  INST.forEach(function(i){var it=skItem(i.iid);if(!it)return;var p=i.part;if(o.pr&&prState().off[p.id])return;if(bid&&p.id===bid)return;var G=skGeo(p),bg=G.g;
    var on=SK.sel===i.iid,col=skColor(p),m=new THREE.Mesh(bg,new MAT({color:col,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1}));m.position.set(it.p[0],it.p[1],it.p[2]);m.quaternion.set(it.q[0],it.q[1],it.q[2],it.q[3]);m.userData.iid=i.iid;sc.add(m);meshes.push(m);
    var sp=spinSpec(p,SK.mode==='detail'&&p.mesh&&geo[p.mesh.id]?bg:null);var see=sp&&!(o.pr&&prState().spinSee===false);if(sp){if(see)seeMesh(m,0.35);var rg=spinRing(sp,theme.ink||'#3a4250');rg.position.copy(m.position);rg.quaternion.copy(m.quaternion);sc.add(rg);}
    var eg=G.e||new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1)),ln=new THREE.LineSegments(eg,new THREE.LineBasicMaterial({color:on?theme.crit:theme.ink,transparent:!on,opacity:on?1:0.75}));ln.position.copy(m.position);ln.quaternion.copy(m.quaternion);if(see&&!on){ln.material.transparent=true;ln.material.opacity=0.25;}if(G.e)sc.add(ln);
    if(on){var bh=new THREE.BoxHelper(m,theme.crit);sc.add(bh);}
    if(SK.ghost){var gm=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.22,depthTest:false,depthWrite:false}));gm.position.copy(m.position);gm.quaternion.copy(m.quaternion);gh.add(gm);
      var gl=new THREE.LineSegments(eg,new THREE.LineDashedMaterial({color:on?theme.crit:theme.ink,dashSize:6*SK.k,gapSize:5*SK.k,depthTest:false,transparent:true,opacity:0.7}));gl.position.copy(m.position);gl.quaternion.copy(m.quaternion);gl.computeLineDistances();if(G.e)gh.add(gl);}});
  if(o.pr?prState().cables:SK.links){SK.cab=SK.cab||{__used:{}};var cb=skBox(),R0=Math.max(0.6,(cb.isEmpty()?500:cb.getSize(new THREE.Vector3()).length())*0.0009);
    (checks.links||[]).forEach(function(l){if(l.missing||!l.a||!l.pt)return;var I1=INST_BY[l.from],I2=l.to?INST_BY[l.to]:null;if(!I1||!skItem(l.from)||(l.to&&!skItem(l.to)))return;if(o.pr&&(prState().off[I1.part.id]||(I2&&prState().off[I2.part.id])))return;if(bid&&(I1.part.id===bid||(I2&&I2.part.id===bid)))return;
      var pts=(l.path||[l.a,l.pt]).map(function(x){return new THREE.Vector3(x[0],x[1],x[2]);});pts[0]=toSketch(pts[0],l.from);pts[pts.length-1]=toSketch(pts[pts.length-1],l.to);
      cableMeshes(l.rl,pts,R0,l.ok,MAT,1,SK.cab).forEach(function(c){sc.add(c);});});cacheSweep(SK.cab);}
  return {sc:sc,gh:gh,meshes:meshes};}
/* one scale (mm per pixel) for all three views, so sizes compare across them and with the shelf */
/* three equal views side by side; one scale for all (zoom 100% = the frame fits) */
function skLayout(fit){var b=skBox(),c=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3()),host=$('#skViews'),gap=10,pad=24;
  var W=Math.max(160,Math.floor((host.clientWidth-2*gap)/3)),top=host.getBoundingClientRect().top,H=Math.max(220,Math.min(W*1.15,window.innerHeight-top-$('#skBank').offsetHeight-40));
  var ext=SKV.map(function(V){var eu=Math.abs(V.u[0])*sz.x+Math.abs(V.u[1])*sz.y+Math.abs(V.u[2])*sz.z,ev=Math.abs(V.w[0])*sz.x+Math.abs(V.w[1])*sz.y+Math.abs(V.w[2])*sz.z;return [eu,ev];});
  SK.k0=Math.max(Math.max.apply(null,ext.map(function(e){return Math.max(e[0]/(W-2*pad),e[1]/(H-2*pad));})),0.05);if(fit||!SK.c0){SK.c0=[c.x,c.y,c.z];}
  SK.W=W;SK.H=H;SK.rows.forEach(function(r){r.W=W;r.H=H;r.cv.style.width=W+'px';r.cv.style.height=H+'px';r.ren.setSize(W,H,false);});skCams();}
function skCams(){SK.k=SK.k0/SK.zoom;SK.c=[0,1,2].map(function(a){return SK.c0[a]+SK.pan[a];});var c=SK.c,W=SK.W,H=SK.H;
  SK.rows.forEach(function(r){var V=r.V,cam=r.cam,dist=20000;cam.left=-W*SK.k/2;cam.right=W*SK.k/2;cam.top=H*SK.k/2;cam.bottom=-H*SK.k/2;cam.near=1;cam.far=40000;
    cam.position.set(c[0]+V.d[0]*dist/2,c[1]+V.d[1]*dist/2,c[2]+V.d[2]*dist/2);cam.up.set(V.w[0],V.w[1],V.w[2]);cam.lookAt(c[0],c[1],c[2]);cam.updateProjectionMatrix();});
  var zl=$('#skZoomL');if(zl)zl.textContent=Math.round(SK.zoom*100)+'%';var zr=$('#skZoom');if(zr&&document.activeElement!==zr)zr.value=String(Math.round(Math.log(SK.zoom)/Math.log(2)*100));}
/* zoom keeps the point under the mouse in place (or the middle, from the buttons) */
function skZoom(z,r,cx,cy){z=Math.max(0.25,Math.min(8,z));if(r&&cx!==undefined){var before=skWorld(r,cx,cy);SK.zoom=z;skCams();var after=skWorld(r,cx,cy);for(var a=0;a<3;a++)SK.pan[a]+=before[a]-after[a];}else SK.zoom=z;skCams();skRender(false);}
function skZoomAt(r,cx,cy,f){skZoom(SK.zoom*f,r,cx,cy);}
function skRender(relayout,fit){if(!P||$('#sketchView').hidden)return;if(!SK.built)skBuild();if(relayout||fit||SK.ver!==shell.ver){if(fit||SK.ver!==shell.ver){SK.zoom=1;SK.pan=[0,0,0];}skLayout(fit||SK.ver!==shell.ver);SK.ver=shell.ver;}
  var S=skScene();SK.meshes=S.meshes;var bg=new THREE.Color(theme.viewport||'#eeeeee');
  SK.rows.forEach(function(r){r.ren.setClearColor(bg,1);r.ren.clear();r.ren.render(S.sc,r.cam);if(SK.ghost)r.ren.render(S.gh,r.cam);});
  skAxes();skShelf();skInfo();skLegend();setSeg('skSegMode',SK.mode);setSeg('skSegCol',SK.colMode);$('#skUndo').disabled=SK.hi<=0;$('#skRedo').disabled=SK.hi>=SK.hist.length-1;$('#skGhost').setAttribute('aria-pressed',String(SK.ghost));$('#skLinks').setAttribute('aria-pressed',String(SK.links));$('#skBase').setAttribute('aria-pressed',String(SK.base!==false));$('#skBase').title=t('skBaseT');$('#skLockC').checked=SK.lock;}
/* one small front mark in the top-left corner of each view, drawn like the print sheet's front arrow:
   a chevron pointing where the front faces, a dot in a ring when the front faces you, a cross in a ring when it faces away.
   It follows the selected part's front (its own +Z); with nothing selected it shows the product's front. */
function skAxes(){var it=SK.sel?skItem(SK.sel):null,q=new THREE.Quaternion();if(it&&it.q)q.set(it.q[0],it.q[1],it.q[2],it.q[3]);
  var f=new THREE.Vector3(0,0,1).applyQuaternion(q),col=it?'var(--ink)':'var(--mute)';
  SK.rows.forEach(function(r){var V=r.V,dx=V.u[0]*f.x+V.u[1]*f.y+V.u[2]*f.z,dy=-(V.w[0]*f.x+V.w[1]*f.y+V.w[2]*f.z),dz=V.d[0]*f.x+V.d[1]*f.y+V.d[2]*f.z,len=Math.hypot(dx,dy),g;
    if(len<0.35)g=dz>0?'<circle cx="8" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="8" cy="8" r="1.1" fill="currentColor"/>':'<circle cx="8" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M6 6l4 4M10 6l-4 4" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>';
    else{var a=Math.atan2(dy,dx)*180/Math.PI;g='<path d="M5.5 4.5 L10 8 L5.5 11.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" transform="rotate('+a.toFixed(1)+' 8 8)"/>';}
    r.ax.innerHTML=g;r.ax.style.color=col;r.ax.setAttribute('data-who',it?'part':'world');r.view.title=it?t('skAxPart'):t('skAxWorld');});}
/* parts not yet placed in the sketch wait on a shelf beside each view, drawn at the same scale and seen from the same side */
/* the bank: parts not yet placed, drawn from the front at the views' scale; copies of one part share a card */
function skShelf(){var left=[],seen={};INST.forEach(function(i){if(skItem(i.iid))return;if(seen[i.part.id]){seen[i.part.id].n++;return;}var g={i:i,n:1};seen[i.part.id]=g;left.push(g);});
  var sh=$('#skBankList'),sl=sh.scrollLeft;sh.textContent='';$('#skBankN').textContent=left.length?String(left.reduce(function(a,g){return a+g.n;},0)):'';
  if(!left.length){sh.appendChild(el('p','fine',t('skAllIn')));return;}var MAXH=96,V=SKV[0];
  left.forEach(function(g){var i=g.i,h=halfExtents(psize(i.part),[0,0,0,1]),wu=2*h[0],wv=2*h[1],sc=Math.max(1/SK.k,0),w=wu/SK.k,hh=wv/SK.k,f=Math.min(1,MAXH/Math.max(hh,1),220/Math.max(w,1));
    var cell=el('div','skcell'),bx=el('div','skpart');bx.style.width=Math.max(4,w*f)+'px';bx.style.height=Math.max(4,hh*f)+'px';bx.style.background=skColor(i.part);if(f<1)bx.classList.add('skscaled');
    bx.title=i.label+' · '+fmt(psize(i.part)[0])+'×'+fmt(psize(i.part)[1])+'×'+fmt(psize(i.part)[2])+' mm'+(f<1?' · '+t('skScaled'):'');
    cell.appendChild(bx);cell.appendChild(el('span','sknm',i.part.name+(g.n>1?' ×'+g.n:'')));cell.title=bx.title;cell.addEventListener('pointerdown',function(e){skShelfDown(i,null,e);});sh.appendChild(cell);});sh.scrollLeft=sl;}
function skInfo(){var box=$('#skInfo');box.textContent='';var i=SK.sel&&INST_BY[SK.sel],it=SK.sel&&skItem(SK.sel);
  if(!i||!it){box.appendChild(el('span','fine',t('skHint')));return;}
  var sw=el('span','sw');sw.style.background=skColor(i.part);box.appendChild(sw);box.appendChild(el('b','',i.label));
  ['X','Y','Z'].forEach(function(a,ax){var l=el('label','skxyz');l.appendChild(el('span','mono',a));var inp=el('input');inp.type='number';inp.step=ui.grid?5:1;inp.value=fmt(it.p[ax]);inp.id='skp'+a;
    inp.onchange=function(){var v=Number(inp.value);if(!isFinite(v))return;it.p[ax]=v;skPush();skRender(false);};l.appendChild(inp);box.appendChild(l);});
  box.appendChild(btn('small danger',t('skBack'),function(){delete skState().items[SK.sel];SK.sel=null;skPush();skRender(false);}));
  /* turning: slider = by hand, number = exact degrees about the model's X, Y, Z */
  var eu=new THREE.Euler().setFromQuaternion(new THREE.Quaternion(it.q[0],it.q[1],it.q[2],it.q[3]),'XYZ'),deg=[eu.x,eu.y,eu.z].map(function(v){var d=Math.round(v*1800/PI)/10;return d===-0?0:d;});
  var rg=el('div','skrot');rg.dir='ltr';rg.appendChild(el('span','lab',t('rotT')));
  function setR(ax,v,live){var d=deg.slice();d[ax]=v;var q=new THREE.Quaternion().setFromEuler(new THREE.Euler(d[0]*PI/180,d[1]*PI/180,d[2]*PI/180,'XYZ'));it.q=[q.x,q.y,q.z,q.w].map(function(n){return Math.round(n*1e6)/1e6;});deg=d;
    if(live)skDraw();else{skPush();skRender(false);}}
  ['X','Y','Z'].forEach(function(a,ax){var l=el('label','skxyz');l.appendChild(el('span','mono',a));var r=el('input');r.type='range';r.min='-180';r.max='180';r.step='1';r.value=String(deg[ax]);r.id='skr'+a;r.setAttribute('aria-label',t('rotT')+' '+a);
    var n=el('input');n.type='number';n.step='0.1';n.value=String(deg[ax]);n.id='skrN'+a;n.setAttribute('aria-label',t('rotT')+' '+a);
    r.oninput=function(){n.value=r.value;setR(ax,+r.value,true);};r.onchange=function(){setR(ax,+r.value,false);};n.onchange=function(){var v=Number(n.value);if(!isFinite(v))return;v=((v+180)%360+360)%360-180;setR(ax,Math.round(v*10)/10,false);};
    l.appendChild(r);l.appendChild(n);rg.appendChild(l);});
  SKV.forEach(function(V){rg.appendChild(btn('small','90° '+t(V.lab),function(){skRot(V);}));});box.appendChild(rg);}
/* redraw the views only (no panel rebuild) while a slider moves */
function skDraw(){var S=skScene();SK.meshes=S.meshes;var bg=new THREE.Color(theme.viewport||'#eeeeee');SK.rows.forEach(function(r){r.ren.setClearColor(bg,1);r.ren.clear();r.ren.render(S.sc,r.cam);if(SK.ghost)r.ren.render(S.gh,r.cam);});}
function skRot(V){var it=SK.sel&&skItem(SK.sel);if(!it)return;var q=new THREE.Quaternion(it.q[0],it.q[1],it.q[2],it.q[3]),r=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(V.d[0],V.d[1],V.d[2]),PI/2);q.premultiply(r);it.q=[q.x,q.y,q.z,q.w].map(function(n){return Math.round(n*1e6)/1e6;});skPush();skRender(false);}
function skWorld(r,cx,cy){var rc=r.cv.getBoundingClientRect(),du=(cx-rc.left-rc.width/2)*SK.k,dv=-(cy-rc.top-rc.height/2)*SK.k,V=r.V,c=SK.c;return [0,1,2].map(function(a){return c[a]+V.u[a]*du+V.w[a]*dv;});}
function skSnap(v){return ui.grid?Math.round(v/5)*5:Math.round(v*10)/10;}
function skDown(r,e){if(e.button!==0)return;var rc=r.cv.getBoundingClientRect(),nd=new THREE.Vector2((e.clientX-rc.left)/rc.width*2-1,-(e.clientY-rc.top)/rc.height*2+1),rr=new THREE.Raycaster();rr.setFromCamera(nd,r.cam);
  var hits=rr.intersectObjects(SK.meshes||[],false);if(!hits.length){SK.sel=null;e.preventDefault();r.cv.setPointerCapture(e.pointerId);SK.drag={pan:true,r:r,s:SK.pan.slice(),m:[e.clientX,e.clientY]};skRender(false);return;}
  /* with hidden parts shown, a click goes to the nearest part even if the frame covers it */
  var iid=hits[0].object.userData.iid,it=skItem(iid);SK.sel=iid;e.preventDefault();r.cv.setPointerCapture(e.pointerId);SK.drag={r:r,iid:iid,s:it.p.slice(),m:[e.clientX,e.clientY],moved:false};skRender(false);}
function skMove(e){var d=SK.drag;if(!d)return;if(d.pan){var du0=(e.clientX-d.m[0])*SK.k,dv0=-(e.clientY-d.m[1])*SK.k,V0=d.r.V;for(var a0=0;a0<3;a0++)SK.pan[a0]=d.s[a0]-V0.u[a0]*du0-V0.w[a0]*dv0;skCams();skRender(false);return;}if(d.shelf){d.gh.style.left=(e.clientX-d.off[0])+'px';d.gh.style.top=(e.clientY-d.off[1])+'px';return;}
  var du=(e.clientX-d.m[0])*SK.k,dv=-(e.clientY-d.m[1])*SK.k;if(Math.abs(e.clientX-d.m[0])+Math.abs(e.clientY-d.m[1])>2)d.moved=true;var it=skItem(d.iid),V=d.r.V;
  for(var a=0;a<3;a++){var mv=V.u[a]*du+V.w[a]*dv;it.p[a]=Math.abs(V.u[a])+Math.abs(V.w[a])>0?skSnap(d.s[a]+mv):d.s[a];}skRender(false);}
function skUp(e){var d=SK.drag;SK.drag=null;if(!d||d.pan)return;var o=document.elementFromPoint(e.clientX,e.clientY);
  if(d.shelf){d.gh.remove();var cv=o&&o.closest&&o.closest('.skview');if(!cv)return;var r=SK.rows.filter(function(x){return x.view===cv;})[0];if(!r)return;
    var w=skWorld(r,e.clientX,e.clientY),dep=r.V.d,c=SK.c;var p=[0,1,2].map(function(a){return Math.abs(dep[a])?c[a]:skSnap(w[a]);});skState().items[d.i.iid]={on:true,p:p,q:[0,0,0,1]};SK.sel=d.i.iid;skPush();skRender(false);return;}
  if(o&&o.closest&&o.closest('.skbank')){delete skState().items[d.iid];SK.sel=null;skPush();skRender(false);return;}
  if(d.moved)skPush();}
function skShelfDown(i,r,e){if(e.button!==0)return;e.preventDefault();var bx=e.currentTarget.querySelector('.skpart'),rc=bx.getBoundingClientRect(),gh=bx.cloneNode(true);gh.classList.add('skfly');document.body.appendChild(gh);
  var off=[rc.width/2,rc.height/2];gh.style.left=(e.clientX-off[0])+'px';gh.style.top=(e.clientY-off[1])+'px';SK.drag={shelf:true,i:i,gh:gh,off:off};}
/* legend: one swatch per part that is in the sketch, with how many copies */
function skLegendRows(pr){var L=[],off=pr?prState().off:{};P.parts.forEach(function(p){if(off[p.id])return;var n=INST.filter(function(i){return i.part===p&&skItem(i.iid);}).length;if(n)L.push({p:p,n:n,c:skColor(p)});});return L;}
/* the legend doubles as a picker: click a part to select it (again = its next copy), for parts too small or hidden behind others */
function skLegend(){var box=$('#skLegend');box.textContent='';var L=skLegendRows();box.hidden=!L.length;L.forEach(function(r){
  var ids=INST.filter(function(i){return i.part===r.p&&skItem(i.iid);}).map(function(i){return i.iid;}),k=ids.indexOf(SK.sel);
  var it=el('button','sklg'+(k>=0?' on':''));it.type='button';it.title=t('skLgPick');it.setAttribute('aria-pressed',String(k>=0));
  var sw=el('span','sw');sw.style.background=r.c;it.appendChild(sw);it.appendChild(el('span','',r.p.name+(r.n>1?' ×'+r.n:'')+(k>=0&&r.n>1?' · '+(k+1)+'/'+r.n:'')));
  it.onclick=function(){SK.sel=ids[(k+1)%ids.length];skRender(false);};box.appendChild(it);});}
/* A4 landscape sheet at 300 dpi: title, the three views at one scale, colour legend, the "why" text, scale bar */
function skExportA4(){var Wp=3508,Hp=2480,m=130,cv=document.createElement('canvas');cv.width=Wp;cv.height=Hp;var x=cv.getContext('2d'),rtl=lang==='he',st=skState(),L=skLegendRows();
  x.fillStyle='#ffffff';x.fillRect(0,0,Wp,Hp);x.fillStyle='#1b1c1a';x.textBaseline='alphabetic';x.direction=rtl?'rtl':'ltr';x.textAlign=rtl?'right':'left';var X0=rtl?Wp-m:m;
  x.font='700 76px Heebo, Arial, sans-serif';x.fillText(st.title||P.name,X0,m+60);
  x.font='400 38px Heebo, Arial, sans-serif';x.fillStyle='#666b63';x.fillText(P.name+' · '+new Date().toLocaleDateString(rtl?'he-IL':'en-GB'),X0,m+118);
  x.strokeStyle='#1b1c1a';x.lineWidth=3;x.beginPath();x.moveTo(m,m+150);x.lineTo(Wp-m,m+150);x.stroke();
  /* views */
  var gap=50,top=m+230,vw=Math.floor((Wp-2*m-2*gap)/3),botH=640,vh=Hp-top-m-botH-40,b=skBox(),c=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3()),pad=60;
  var k=Math.max.apply(null,SKV.map(function(V){var eu=Math.abs(V.u[0])*sz.x+Math.abs(V.u[1])*sz.y+Math.abs(V.u[2])*sz.z,ev=Math.abs(V.w[0])*sz.x+Math.abs(V.w[1])*sz.y+Math.abs(V.w[2])*sz.z;return Math.max(eu/(vw-2*pad),ev/(vh-2*pad));}));
  var ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setPixelRatio(1);ren.setSize(vw,vh,false);ren.autoClear=false;var keepSel=SK.sel;SK.sel=null;var S=skScene();SK.sel=keepSel;
  var order=rtl?[0,1,2]:[0,1,2];order.forEach(function(ix,pos){var V=SKV[ix],cam=new THREE.OrthographicCamera(-vw*k/2,vw*k/2,vh*k/2,-vh*k/2,1,40000);cam.position.set(c.x+V.d[0]*10000,c.y+V.d[1]*10000,c.z+V.d[2]*10000);cam.up.set(V.w[0],V.w[1],V.w[2]);cam.lookAt(c);cam.updateProjectionMatrix();
    ren.setClearColor(0xffffff,1);ren.clear();ren.render(S.sc,cam);if(SK.ghost)ren.render(S.gh,cam);var px=rtl?Wp-m-(pos+1)*vw-pos*gap:m+pos*(vw+gap);
    x.drawImage(ren.domElement,px,top);x.strokeStyle='#cfd3c8';x.lineWidth=2;x.strokeRect(px,top,vw,vh);x.fillStyle='#1b1c1a';x.font='600 40px Heebo, Arial, sans-serif';x.textAlign='center';x.fillText(t(V.lab),px+vw/2,top-22);});
  ren.dispose();x.textAlign=rtl?'right':'left';
  /* legend and text share the bottom band */
  var by=top+vh+70,colW=(Wp-2*m-gap)/2,legX=rtl?Wp-m:m,noteX=rtl?Wp-m-colW-gap:m+colW+gap;
  x.font='700 42px Heebo, Arial, sans-serif';x.fillStyle='#1b1c1a';x.fillText(t('skLegendT'),legX,by);
  x.font='400 32px Heebo, Arial, sans-serif';var per=Math.ceil(L.length/2)||1,lw=colW/2,lh=Math.min(54,Math.floor((botH-120)/per));
  L.forEach(function(r,ix){var col=Math.floor(ix/per),row=ix%per,yy=by+50+row*lh,xx=rtl?legX-col*lw:legX+col*lw;x.fillStyle=r.c;var sx=rtl?xx-34:xx;x.fillRect(sx,yy-26,34,34);x.strokeStyle='#1b1c1a';x.lineWidth=1.5;x.strokeRect(sx,yy-26,34,34);
    x.fillStyle='#1b1c1a';var label=r.p.name+(r.n>1?' ×'+r.n:''),tx=rtl?xx-50:xx+50,maxw=lw-70;while(x.measureText(label).width>maxw&&label.length>4)label=label.slice(0,-2);x.fillText(label,tx,yy);});
  x.font='700 42px Heebo, Arial, sans-serif';x.fillText(t('skWhyT'),rtl?noteX:noteX,by);x.font='400 34px Heebo, Arial, sans-serif';
  var words=String(st.note||'').split(/\s+/).filter(Boolean),line='',yy=by+56,lines=[];(String(st.note||'').split('\n')).forEach(function(par){var ws=par.split(/\s+/).filter(Boolean),ln='';ws.forEach(function(w){var tt=ln?ln+' '+w:w;if(x.measureText(tt).width>colW&&ln){lines.push(ln);ln=w;}else ln=tt;});lines.push(ln);});
  lines.slice(0,Math.floor((botH-80)/48)).forEach(function(l,ix){x.fillText(l,noteX,yy+ix*48);});
  /* scale bar: a round length close to 1/5 of a view width */
  var target=vw*k/5,mag=Math.pow(10,Math.floor(Math.log10(target))),len=[1,2,5,10].map(function(f){return f*mag;}).filter(function(v){return v<=target;}).pop()||mag,bl=len/k,sx0=rtl?m:Wp-m-bl,sy=Hp-m+10;
  x.fillStyle='#1b1c1a';x.fillRect(sx0,sy-14,bl,14);x.fillStyle='#ffffff';x.fillRect(sx0+bl/2,sy-12,bl/2-2,10);x.fillStyle='#1b1c1a';x.font='400 30px Heebo, Arial, sans-serif';x.textAlign='center';x.direction='ltr';x.fillText(fmt(len)+' mm',sx0+bl/2,sy-26);
  var paper=k*(300/25.4);x.direction='ltr';x.textAlign='left';var sc1='1:'+Math.round(paper),scx=rtl?sx0+bl+40:sx0-30-x.measureText(sc1).width-x.measureText(t('skScaleT')+' ').width;x.font='600 30px Heebo, Arial, sans-serif';x.fillText(sc1,scx,sy);var w1=x.measureText(sc1+'  ').width;x.font='400 30px Heebo, Arial, sans-serif';x.direction=rtl?'rtl':'ltr';x.textAlign=rtl?'right':'left';x.fillText(t('skScaleT'),rtl?scx+w1+x.measureText(t('skScaleT')).width:scx+w1,sy);
  cv.toBlob(function(bl2){saveFile(safeName(st.title||P.name)+'-A4.png',bl2,true);},'image/png');return cv;}
function skFromWork(){var it=skState().items={};onList().forEach(function(i){var w=P.work.items[i.iid];it[i.iid]={on:true,p:w.p.slice(),q:w.q.slice()};});skPush();skRender(true);toast(t('skPulled',Object.keys(it).length));}
function skToWork(){var n=0,S=skState().items;INST.forEach(function(i){var s=S[i.iid];if(!s||!s.on)return;var w=P.work.items[i.iid];w.on=true;w.p=s.p.slice();w.q=s.q.slice();w.lock=SK.lock;w.ext=false;w.why=t('whySketch');syncItem(i.iid);n++;});
  if(!n){toast(t('skEmpty'));return;}commit();showPage('3d');setView(ui.view);toast(t('skSent',n));}
function skBind(){window.addEventListener('pointermove',function(e){if(SK.drag)skMove(e);});window.addEventListener('pointerup',function(e){if(SK.drag)skUp(e);});
  window.addEventListener('resize',function(){if(!$('#sketchView').hidden)skRender(true);});
  $('#skPull').onclick=skFromWork;$('#btnTo2d').onclick=function(){showPage('sketch');skFromWork();};$('#mapToGraph').onclick=function(){showPage('graph');};$('#mapImport').onclick=ciOpen;$('#ciCancel').onclick=function(){$('#ciModal').hidden=true;};$('#ciTpl').onclick=function(){saveFile(safeName(P.name+' connections')+'.xlsx',connBlob(),false);};$('#ciGo').onclick=ciApply;$('#ciReadBtn').onclick=function(){var tx=$('#ciText').value;if(!tx.trim()){toast(t('ciBad'));return;}var wb=XLSX.read(tx,{type:'string',raw:true}),ws=wb.Sheets[wb.SheetNames[0]];ciRead(XLSX.utils.sheet_to_json(ws,{header:1,defval:'',raw:false}));};$('#ciFile').onchange=function(){var f=$('#ciFile').files[0];if(!f)return;f.arrayBuffer().then(function(buf){var wb=XLSX.read(buf,{type:'array'}),ws=wb.Sheets[wb.SheetNames[0]];ciRead(XLSX.utils.sheet_to_json(ws,{header:1,defval:'',raw:false}));}).catch(function(){toast(t('ciBad'));});$('#ciFile').value='';};$('#gBack').onclick=function(){showPage('map');};$('#skSend').onclick=skToWork;$('#skUndo').onclick=function(){skUndo(-1);};$('#skRedo').onclick=function(){skUndo(1);};
  $('#skGhost').onclick=function(){SK.ghost=!SK.ghost;skRender(false);};$('#skLinks').onclick=function(){SK.links=!SK.links;skRender(false);};$('#skBase').onclick=function(){SK.base=SK.base===false;skRender(false);};$('#skLockC').onchange=function(){SK.lock=$('#skLockC').checked;};
  $('#skFit').onclick=function(){skRender(true,true);};
  document.querySelectorAll('#skSegMode button').forEach(function(b){b.onclick=function(){SK.mode=b.dataset.v;skRender(false);};});document.querySelectorAll('#skSegCol button').forEach(function(b){b.onclick=function(){SK.colMode=b.dataset.v;skRender(false);};});
  prBind();
  $('#skZin').onclick=function(){skZoom(SK.zoom*1.25);};$('#skZout').onclick=function(){skZoom(SK.zoom/1.25);};$('#skZoom').oninput=function(){skZoom(Math.pow(2,Number($('#skZoom').value)/100));};
  $('#skClear').onclick=function(){confirmBox(t('skQClear'),function(){skState().items={};SK.sel=null;skPush();skRender(true);});};}
function skOpen(){skState();var nw=SK.pid!==P.id;if(nw){SK.pid=P.id;SK.sel=null;SK.hist=[JSON.stringify(skState())];SK.hi=0;}skRender(true,nw||!SK.c0);}

/* ================= interactive HTML export: a landscape landing page built from the print sheet ================= */
Object.assign(L,{prStepBB:['STEP בלוקים','STEP blocks'],prStepBTip:['כל רכיב כקופסה או גליל לפי המידות בטבלה, כגוף אמיתי (פאות ישרות ומשטח גלילי) שאפשר למדוד ולעשות לו mate בסולידוורקס. כל רכיב הוא חלק נפרד בהרכבה, באותו מקום ובאותו סיבוב. השלדה, אם היא מוצגת, נשארת כמשולשים.','Each part as a box or cylinder from the table sizes, as a real solid (flat and cylindrical faces) you can measure and mate in CAD. Each part is its own component, in the same place and turn. The frame, if shown, stays as triangles.'],pageMeas:['מדידות','Measure'],mzFrame:['שלדה / מעטפת','Frame / shell'],mzSrcT:['מה מודדים','Measure'],mzShapeT:['תצורה','Shape'],mzModeT:['מה מודדים','What to measure'],mzPP:['נקודה ↔ נקודה','Point ↔ point'],mzObj:['רכיב ↔ רכיב','Part ↔ part'],mzSize:['מידות רכיב','Part size'],mzSnapT:['איפה הנקודה נתפסת','Where the point snaps'],mzSurf:['על המשטח','On the surface'],mzVert:['פינה קרובה','Nearest corner'],mzCenter:['מרכז הרכיב','Part centre'],mzViewT:['מבט','View'],mzFit:['התאם','Fit'],mzHPt1:['לחץ על הנקודה הראשונה','Click the first point'],mzHPt2:['לחץ על הנקודה השנייה · Esc לביטול','Click the second point · Esc cancels'],mzHObj1:['לחץ על הרכיב הראשון','Click the first part'],mzHObj2:['לחץ על הרכיב השני · Esc לביטול','Click the second part · Esc cancels'],mzHSize:['לחץ על רכיב כדי לקבל את המידות שלו','Click a part to get its size'],mzHelp:['כל המידות במ״מ. גרירה מסובבת, גלגלת מקרבת, גרירה בכפתור ימני מזיזה. קליק ימני על רכיב מסתיר אותו, כדי להגיע לרכיבים שבפנים. הנקודות זזות עם הרכיב אם מזיזים אותו.','All sizes in mm. Drag turns, wheel zooms, right-drag pans. Right-click a part to hide it and reach the parts inside. Points move with their part if it moves.'],mzHidden:['{a} רכיבים מוסתרים','{a} parts hidden'],mzShowAllB:['הצג הכל','Show all'],mzListT:['מדידות','Measurements'],mzEmptyT:['עוד אין מדידות. בחר סוג מדידה ולחץ על הדגם.','No measurements yet. Pick a type and click the model.'],mzClearB:['נקה הכל','Clear all'],mzCopyB:['העתק טבלה','Copy table'],mzCopied:['הטבלה הועתקה, אפשר להדביק ב-Excel','Table copied, paste it into Excel'],mzColWhat:['מדידה','Measurement'],mzColDist:['מרחק ישר','Straight distance'],mzDist:['מרחק ישר','Straight distance'],mzGap:['מרווח קצר ביותר','Smallest gap'],mzCC:['מרכז למרכז','Centre to centre'],mzOv:['חפיפה בציר','Overlap on axis'],mzTouch:['נוגעים / חופפים','Touching / overlapping'],mzSizeOf:['מידות:','Size:'],mzSizeNote:['המעטפת של הרכיב כפי שהוא מוצב (X אורך, Y גובה, Z רוחב)','The part\'s envelope as placed (X length, Y height, Z width)'],mzGone:['הרכיב לא מוצב במקור הזה','The part is not placed in this source'],prOutG:['תמונות PNG','PNG images'],prA3VT:['היטל','View'],prSheet:['דף ההדפסה A4','Print sheet A4'],prA3One:['הורד PNG','Download PNG'],prCablesC:['חיבורים וחוטים','Connections and wires'],prA3Hint2:['חזית, צד, מבט על ואיזומטרי נשמרים בגודל A3 (420×297 מ"מ, 300dpi), כל אחד בקובץ נפרד וממלא את הדף. שלושת ההיטלים באותו קנה מידה. באיזומטרי אפשר לגרור בתצוגה כדי לסובב.','Front, side, top and isometric are saved at A3 (420×297 mm, 300 dpi), each as its own file filling the page. The three projections share one scale. In isometric you can drag the preview to turn it.'],prIso:['איזומטרי','Isometric'],prAngT:['זווית המבט האיזומטרי','Isometric view angle'],prAz:['סיבוב (°)','Turn (°)'],prEl:['הטיה (°)','Tilt (°)'],prAngQT:['מאיזו פינה','From which corner'],prAngKT:['גובה המבט','View height'],prAngIso:['איזומטרי 35.26°','Isometric 35.26°'],prAngLow:['נמוך 20°','Low 20°'],prAngHigh:['גבוה 50°','High 50°'],prAngHint:['גרירה בתצוגה משנה את הזווית, והמספרים מתעדכנים. אותה זווית משמשת בדף ההדפסה, בתמונות A3 ובפתיחת דף ה-HTML.','Dragging the view changes the angle and the numbers follow. The same angle is used on the print sheet, the A3 images and when the HTML page opens.'],prA3T:['כל היטל כתמונת PNG בגודל A3','Each view as an A3 PNG'],prA3L:['לרוחב','Landscape'],prA3P:['לאורך','Portrait'],prA3All:['כל הארבעה','All four'],prA3Hint:['כל היטל נשמר כקובץ נפרד ביחס A3 (420×297 מ"מ, 300dpi). חזית, צד ומבט על באותו קנה מידה. ההזזות והזום של הדף לא משפיעים: כל תמונה ממורכזת וממלאת את הדף.','Each view is saved as its own file at A3 proportions (420×297 mm, 300 dpi). Front, side and top share one scale. The sheet\'s pan and zoom are not used: each image is centred and fills the page.'],prA3Busy:['מכין תמונות A3…','Preparing A3 images…'],prA3Done:['נשמרו {a} תמונות A3','{a} A3 images saved'],skBaseB:['בסיס','Base'],skBaseT:['הצג או הסתר את רכיב הבסיס (שלדה או מעטפת)','Show or hide the base part (frame or shell)'],hxCab:['חיבורים','Connections'],hxExD:['מרחק','Distance'],hxExpB:['פיצוץ','Explode'],hxExU:['אחידות','Evenness'],ciTplB:['הורד טבלת חיבורים (Excel)','Download connections sheet (Excel)'],ciTplEx:['דוגמה: שורה שמתחילה ב-# לא נקראת. מחק אותה','Example: a row starting with # is not read. Delete it'],ciHelpCol:['עמודה','Column'],ciHelpWhat:['מה כותבים','What to write'],ciH1:['המזהה (id) של הרכיב, כמו בגיליון parts. רכיב עם מזהה מדויק מותאם מיד','The part id, as in the parts sheet. An exact id is matched at once'],ciH2:['שם לקריאה בלבד. אם אין id, משתמשים בשם ובדגם כדי להתאים','A name to read. Without an id, name and model are used to match'],ciH3:['power (חשמל), data (נתונים), water (מים) או other','power, data, water or other'],ciH4:['לא חובה: eth, can, pwm לנתונים','Optional: eth, can or pwm for data'],ciH5:['המתח (12V) או סוג האות (Ethernet). קובע את צבע הכבל','The voltage (12V) or signal (Ethernet). Sets the cable colour'],ciH6:['הזרם באמפר, לא חובה. קובע את עובי הכבל','The current in amps, optional. Sets the cable thickness'],ciH7:['אורך כבל מרבי במ"מ, לא חובה','Max cable length in mm, optional'],ciH8:['שורה שה-id שלה מתחיל ב-# היא הערה ולא נקראת','A row whose id starts with # is a comment and is skipped'],mapImport:['ייבוא חיבורים','Import connections'],ciTitle:['ייבוא חיבורים ממפת חיווט','Import connections from a wiring map'],ciNote:['הדבק טבלה (CSV, או העתק מ-Excel) או בחר קובץ. אפשר להוריד את טבלת החיבורים של הפרויקט, למלא אותה ב-Excel ולהעלות אותה חזרה. עמודות: from_id, from_name, to_id, to_name, kind, type, label, amps. כל רכיב במפה מותאם לבד לרכיב בטבלה לפי השם והדגם. רכיב שאין לו התאמה מדולג, והחיבור עובר דרכו ישר לרכיב הבא.','Paste a table (CSV, or copied from Excel) or pick a file. You can download the project\'s connections sheet, fill it in Excel and bring it back. Columns: from_id, from_name, to_id, to_name, kind, type, label, amps. Each map node is matched to a part by name and model. A node with no match is skipped and the connection runs through it to the next part.'],ciRead:['קרא','Read'],ciFileB:['או בחר קובץ','or pick a file'],ciNode:['רכיב במפה','Map node'],ciPart:['רכיב בטבלה','Part'],ciSkip:['— דלג (חבר דרכו) —','— skip (connect through it) —'],ciSum:['הותאמו {m} מתוך {n} רכיבים · {l} חיבורים חדשים · {d} כבר קיימים','{m} of {n} nodes matched · {l} new connections · {d} already there'],ciMax:['אורך כבל מרבי (מ"מ)','Max cable length (mm)'],ciGo:['הוסף חיבורים','Add connections'],ciBad:['לא מצאתי עמודות from_id ו-to_id','No from_id and to_id columns found'],ciDone:['נוספו {a} חיבורים','{a} connections added'],skLinksB:['כבלים','Cables'],skAxPart:['החץ בפינה מראה לאן פונה החזית של הרכיב הנבחר','The corner arrow shows where the selected part\'s front faces'],skAxWorld:['החץ בפינה מראה את החזית של המוצר. בחר רכיב כדי לראות את החזית שלו','The corner arrow shows the product\'s front. Select a part to see its front'],tableOut:['ייצא את הטבלה ל-Excel','Export table to Excel'],skLgPick:['לחיצה בוחרת את הרכיב; לחיצה נוספת עוברת לעותק הבא','Click to select the part; click again for its next copy'],hxD3h:['לחיצה כפולה על רכיב = קלוז־אפ · Shift+גרירה = הזזה','Double-click a part = close-up · Shift+drag = move'],to2d:['→ העבר לסקיצה 2D','← Send to 2D sketch'],mapToGraph:['פתח גרף חיבורים','Open connection graph'],gBack:['→ חזרה למפת החיבורים','← Back to the connection map'],prOutT:['ייצוא ל','Output'],prOutP:['הדפסה','Print'],prOutH:['דף HTML','HTML page'],prHxGo:['הורד HTML','Download HTML'],prHxBusy:['מעדכן תצוגה…','Updating preview…'],prHxNote:['בדף ה-HTML התלת־ממד וההיטלים מוצגים באותה תצורה ובאותם צבעים. התצוגה כאן היא הדף עצמו, אפשר לגרור ולנסות.','In the HTML page the 3D and the projections share one shape and one colour scheme. The preview is the page itself: drag and try it.'],hxAsm:['מאוחד','Assembled'],hxExp:['מפוצץ','Exploded'],hxD3:['תלת־ממד','3D'],hxHold:['עמוד שנייה על רכיב כדי לראות אותו מסתובב','Rest on a part for a second to see it turn'],prModeT:['תצורה','Shape'],prColT:['צבעים','Colours'],prPartsT:['רכיבים בדף','Parts on the page'],prHtmlB:['דף HTML אינטראקטיבי','Interactive HTML'],prPdfB:['PDF להדפסה','PDF for print'],
  hxViews:['כל המבטים','All views'],hxParts:['רשימת רכיבים','Parts list'],hxPlaced:['רכיבים מוצבים','parts placed'],hxMass:['ק"ג בלי השלדה','kg without the frame'],hxKinds:['סוגי רכיבים','part types'],
  hxHint:['גלגלת: זום · גרירה: הזזה · לחיצה כפולה: איפוס','Wheel: zoom · drag: move · double-click: reset'],hxMade:['נוצר ב-Config Studio','Made with Config Studio'],hxOrtho:['חזית, צד ומבט על','Front, side and top'],hxMain:['מבט ראשי','Main view'],hxReset:['איפוס','Reset']});
var HX={ren:null};
function hxRen(){if(!HX.ren){HX.ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});HX.ren.setPixelRatio(1);HX.ren.autoClear=false;}return HX.ren;}
function hxFacts(){var fid=framePartId(),n=0,m=0,kinds={};var off=prState().style==='sch'?scState().off:prState().off;INST.forEach(function(i){if(!skItem(i.iid)||i.part.id===fid||off[i.part.id])return;n++;m+=pmass(i.part)||0;kinds[i.part.id]=1;});return {n:n,m:m,k:Object.keys(kinds).length};}
/* everything the page needs: views (svg content in world mm), legend groups, line key */
function hxData(){var pr=prState();
  var views=SKV.map(function(V){return {id:V.v,lab:t(V.lab),u:V.u,w:V.w,d:V.d};});
  /* bottom toolbar: one chip per part, coloured like the model */
  var G=hxGeo(),tb=[],tbi={};
  G.inst.forEach(function(it,ix){var e=tbi[it.pid];if(!e){e=tbi[it.pid]={pid:it.pid,name:it.name,cat:it.cat,c:it.c,n:0,i:ix,num:''};tb.push(e);}e.n++;});
  tb.sort(function(a,b){return a.cat===b.cat?0:(String(a.cat)<String(b.cat)?-1:1);});
  /* opening angle = the angle of the 3D page's perspective camera */
  var a0=null;if(camera===persp){var v0=persp.position.clone().sub(controls.target),l0=v0.length()||1;a0={az:Math.atan2(v0.x,v0.z),el:Math.max(-1.2,Math.min(1.45,Math.asin(v0.y/l0)))};}
  if(pr.persp)a0={az:pr.persp.az*PI/180,el:pr.persp.el*PI/180};
  return {present:pr.present!==false,a0:a0,mm:t('hxMm'),lang:lang,title:pr.title||P.name,project:P.name,note:pr.note||'',views:views,groups:[],key:[],sch:false,geo:G,tb:pr.legend!==false?tb:[],
    T:{views:t('hxViews'),parts:t('hxParts'),placed:t('hxPlaced'),mass:t('hxMass'),kinds:t('hxKinds'),hint:t('hxHint'),made:t('hxMade'),ortho:t('hxOrtho'),why:t('skWhyT'),leg:t('skLegendT'),key:t('scKeyT'),reset:t('hxReset'),spin:'Live Spin',cab:t('hxCab'),exD:t('hxExD'),asm:t('hxAsm'),exp:t('hxExpB'),d3:t('hxD3'),d3h:t('hxD3h'),hold:t('hxHold')},
    css:'',date:new Date().toLocaleDateString(lang==='he'?'he-IL':'en-GB')};}
/* 3D viewer for the exported page: decode geometry, place copies, spin, explode (radial / by category / lift) */
function hx3d(host,G,opt){opt=opt||{};
  var W=host.clientWidth,H=host.clientHeight,ren=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));ren.setSize(W,H);host.appendChild(ren.domElement);
  var sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0xd9dcd4,0.75));var dl=new THREE.DirectionalLight(0xffffff,0.55);dl.position.set(0.6,1,0.8);sc.add(dl);var d2=new THREE.DirectionalLight(0xffffff,0.25);d2.position.set(-0.7,0.4,-0.6);sc.add(d2);
  var dec=function(s,T){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer);};
  var geo=function(o){var q=dec(o.q,Uint16Array),p=new Float32Array(q.length);for(var i=0;i<q.length;i++){var a=i%3;p[i]=o.lo[a]+q[i]/65535*(o.hi[a]-o.lo[a]);}var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setIndex(new THREE.BufferAttribute(dec(o.i,o.i32?Uint32Array:Uint16Array),1));g.computeVertexNormals();return g;};
  var cache=opt.cache||{},items=[],root=new THREE.Group();sc.add(root);
  var b=G.box,c=new THREE.Vector3((b[0]+b[3])/2,(b[1]+b[4])/2,(b[2]+b[5])/2),size=new THREE.Vector3(b[3]-b[0],b[4]-b[1],b[5]-b[2]),R=size.length()/2;
  var fm=null;if(G.frame){fm=new THREE.Mesh(geo(G.frame),new THREE.MeshLambertMaterial({color:'#e4e6e0',side:THREE.DoubleSide}));root.add(fm);}
  G.inst.forEach(function(it){var g=cache[it.g]||(cache[it.g]=geo(G.geos[it.g])),m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:it.c,side:THREE.DoubleSide}));m.position.set(it.p[0],it.p[1],it.p[2]);m.quaternion.set(it.q[0],it.q[1],it.q[2],it.q[3]);if(it.sp){if(it.sp.see!==false)seeMesh(m,0.35);m.add(spinRing(it.sp,'#3a4250'));}root.add(m);items.push({m:m,it:it,home:m.position.clone(),off:new THREE.Vector3()});});
  /* cables between the parts; e = explode amount, so a cable's ends follow the copies they join */
  var cg=new THREE.Group(),cabOn=opt.cables!==false,cabKey=null,cabPid=null;root.add(cg);
  function cabBuild(e){while(cg.children.length){var o0=cg.children.pop();o0.material.dispose();if(!o0.userData.shared)o0.geometry.dispose();}
    (G.cables||[]).forEach(function(cb){var pts=[];for(var i=0;i<cb.p.length;i+=3)pts.push(new THREE.Vector3(cb.p[i],cb.p[i+1],cb.p[i+2]));
      if(e){var oa=cb.a>=0&&items[cb.a]?items[cb.a].off.clone().multiplyScalar(e):new THREE.Vector3(),ob2=cb.b>=0&&items[cb.b]?items[cb.b].off.clone().multiplyScalar(e):new THREE.Vector3(),om=oa.clone().add(ob2).multiplyScalar(0.5);
        pts.forEach(function(p,ix){p.add(ix===0?oa:ix===pts.length-1?ob2:om);});}
      cableBuild(pts,cb.c,cb.r,!!cb.t,THREE.MeshLambertMaterial,1,null).forEach(function(m,k){m.userData.ab=[cb.a,cb.b];m.userData.op0=m.material.opacity;m.userData.shared=m.material.depthTest===false;cg.add(m);});});
    cabHl(cabPid);}
  /* a highlighted part keeps its own cables; the rest fade */
  function cabHl(pid){cabPid=pid;cg.children.forEach(function(m){var ab=m.userData.ab,on=!pid||(ab[0]>=0&&G.inst[ab[0]].pid===pid)||(ab[1]>=0&&G.inst[ab[1]].pid===pid);m.material.transparent=true;m.material.opacity=on?m.userData.op0:m.userData.op0*0.12;});}
  cg.visible=cabOn;
  /* long thin parts (cables, hoses) do not set the framing */
  items.forEach(function(o){var g=o.m.geometry;if(!g.boundingBox)g.computeBoundingBox();var d=g.boundingBox.getSize(new THREE.Vector3()).toArray().sort(function(a,b){return b-a;});o.thin=d[0]>6*Math.max(d[1],1)&&d[0]>300;});
  /* a projection: orthographic camera along one axis, drag pans, wheel zooms (shared with the other projections), drawn only when something changes */
  if(opt.ortho){var O=opt.ortho,u=new THREE.Vector3().fromArray(O.u),w=new THREE.Vector3().fromArray(O.w),dv=new THREE.Vector3().fromArray(O.d),ob=new THREE.Box3();
    items.forEach(function(o){if(!o.thin)ob.expandByObject(o.m);});if(fm)ob.expandByObject(fm);if(ob.isEmpty())ob.expandByObject(root);
    var oc=ob.getCenter(new THREE.Vector3()),os=ob.getSize(new THREE.Vector3()),ext=function(a){return Math.abs(a.x)*os.x+Math.abs(a.y)*os.y+Math.abs(a.z)*os.z;},eu=Math.max(ext(u),1),ev=Math.max(ext(w),1),oR=os.length()+1;
    var bar=document.createElement('div');bar.className='sbar';bar.innerHTML='<i></i><span></span>';host.parentNode.appendChild(bar);
    /* dimension line: spans the whole configuration from edge to edge; zoomed in past the frame, it spans the part nearest the middle that is fully in view */
    /* exact extent along the view's horizontal axis, from the vertices (boxes of rotated parts and discs come out too wide) */
    function uext(obj){var lo=1e30,hi=-1e30,v=new THREE.Vector3();obj.updateMatrixWorld(true);obj.traverse(function(o){if(!o.geometry||(o.material&&o.material.colorWrite===false))return;var pa=o.geometry.attributes.position;if(!pa)return;var st=Math.max(1,Math.floor(pa.count/30000));
      for(var i=0;i<pa.count;i+=st){v.fromBufferAttribute(pa,i).applyMatrix4(o.matrixWorld).sub(oc);var t=v.dot(u);if(t<lo)lo=t;if(t>hi)hi=t;}});return [lo,hi];}
    var all=[1e30,-1e30],byPid={},selPid=null;items.forEach(function(o){var e=uext(o.m);if(e[0]>e[1])return;var bp=byPid[o.it.pid]||(byPid[o.it.pid]=[1e30,-1e30]);bp[0]=Math.min(bp[0],e[0]);bp[1]=Math.max(bp[1],e[1]);if(o.thin)return;all[0]=Math.min(all[0],e[0]);all[1]=Math.max(all[1],e[1]);});
    cabBuild(0);
    if(fm){var ef=uext(fm);all[0]=Math.min(all[0],ef[0]);all[1]=Math.max(all[1],ef[1]);}
    /* dimension line: the whole configuration while all of it is in the frame; zoomed past it, only the part picked in the bottom bar (hidden when none is picked or it is cut off) */
    function sbar(k){var M=24,mm=opt.mm||'mm',fit=function(e){return [W/2+(e[0]-pan[0])/k,W/2+(e[1]-pan[0])/k];},pick=null,x=fit(all);
      if(x[0]>=M&&x[1]<=W-M)pick=all;else if(selPid&&byPid[selPid]){var xx=fit(byPid[selPid]);if(xx[0]>=M&&xx[1]<=W-M&&xx[1]-xx[0]>=8)pick=byPid[selPid];}
      if(!pick){bar.style.display='none';return;}bar.style.display='';var L=pick[1]-pick[0],xs=fit(pick);bar.style.left=Math.round(xs[0])+'px';bar.style.transform='none';bar.firstChild.style.width=Math.round(xs[1]-xs[0])+'px';
      bar.lastChild.textContent=(L>=10?Math.round(L).toLocaleString('en-US'):+L.toFixed(1))+' '+mm;}
    var oz=1,pan=[0,0],ocam=new THREE.OrthographicCamera(-1,1,1,-1,1,oR*20),od=null,os0=function(){return Math.max(eu*1.12/W,ev*1.12/H)/oz;};
    function draw(){W=host.clientWidth||1;H=host.clientHeight||1;ren.setSize(W,H);var k=os0(),cx=oc.clone().addScaledVector(u,pan[0]).addScaledVector(w,pan[1]);
      ocam.left=-W*k/2;ocam.right=W*k/2;ocam.top=H*k/2;ocam.bottom=-H*k/2;ocam.position.copy(cx).addScaledVector(dv,oR*5);ocam.up.copy(w);ocam.lookAt(cx);ocam.updateProjectionMatrix();ren.render(sc,ocam);sbar(k);if(opt.onZoom)opt.onZoom(oz);}
    function zoom(f,e,at){var nz=oz*f;if(nz<0.4||nz>300)return null;var wp=null;
      if(e){var r=host.getBoundingClientRect(),k=os0(),mx=(e.clientX-r.left-W/2)*k,my=-(e.clientY-r.top-H/2)*k;wp=oc.clone().addScaledVector(u,pan[0]+mx).addScaledVector(w,pan[1]+my);pan[0]+=mx*(1-1/f);pan[1]+=my*(1-1/f);}
      /* another projection zoomed at a point: follow it along the axes this view shares with that one */
      else if(at){var rel=at.p.clone().sub(oc);if(Math.abs(u.dot(at.d))<0.5)pan[0]+=(rel.dot(u)-pan[0])*(1-1/f);if(Math.abs(w.dot(at.d))<0.5)pan[1]+=(rel.dot(w)-pan[1])*(1-1/f);}
      oz=nz;draw();return wp?{p:wp,d:dv}:null;}
    host.addEventListener('wheel',function(e){e.preventDefault();var f=Math.exp(-e.deltaY*0.0015);if(opt.link)opt.link(f,api,e);else zoom(f,e);},{passive:false});
    host.addEventListener('pointerdown',function(e){if(e.button>0)return;od={x:e.clientX,y:e.clientY,p:pan.slice()};host.setPointerCapture(e.pointerId);host.classList.add('grab');});
    host.addEventListener('pointermove',function(e){if(!od)return;var k=os0();pan[0]=od.p[0]-(e.clientX-od.x)*k;pan[1]=od.p[1]+(e.clientY-od.y)*k;draw();});
    var oend=function(){od=null;host.classList.remove('grab');};host.addEventListener('pointerup',oend);host.addEventListener('pointercancel',oend);
    window.addEventListener('resize',draw);
    var api={zoom:zoom,cables:function(on){cg.visible=on;draw();},reset:function(){oz=1;pan=[0,0];draw();},hl:function(pid){selPid=pid;cabHl(pid);items.forEach(function(o){var m=o.m.material,dim=pid&&o.it.pid!==pid,b0=o.it.sp&&o.it.sp.see!==false?0.35:1;m.transparent=!!dim||b0<1;m.opacity=dim?Math.min(0.12,b0):b0;m.depthWrite=!dim&&b0===1;});if(fm){fm.material.transparent=!!pid;fm.material.opacity=pid?0.15:1;}draw();}};
    draw();return api;}
  /* explode targets */
  var cats=[];items.forEach(function(o){if(cats.indexOf(o.it.cat)<0)cats.push(o.it.cat);});
  var byY=items.slice().sort(function(a,b){return a.home.y-b.home.y;});
  /* height levels (5 mm steps): parts at the same height move up or down together */
  var lvls=[];items.forEach(function(o){var k=Math.round(o.home.y/5);if(lvls.indexOf(k)<0)lvls.push(k);});lvls.sort(function(a,b){return a-b;});
  /* uni = 0: each part moves in proportion to its distance from the middle; uni = 1: every part moves the same distance */
  var uni=0;function target(mode){items.forEach(function(o,ix){var v=o.home.clone().sub(c);if(mode==='radial'){var rk=lvls.indexOf(Math.round(o.home.y/5)),mid=(lvls.length-1)/2;v.set(v.x*0.18,v.y*0.6+(rk-mid)*R*0.09,v.z*0.18);}else if(mode==='cat'){var k=cats.indexOf(o.it.cat);v.set(v.x*0.2,(k-(cats.length-1)/2)*Math.max(size.y*0.55,R*0.22),v.z*0.2);}else{var r=byY.indexOf(o);v.set(0,r*R*0.06,0);}o.off.copy(v);});}
  var fitC=c.clone(),fitR=R,look=c.clone();
  function fit(){var bb=new THREE.Box3();[0,ex].forEach(function(e){items.forEach(function(o){o.m.position.copy(o.home).addScaledVector(o.off,e);});items.forEach(function(o){if(!o.thin)bb.expandByObject(o.m);});if(fm)bb.expandByObject(fm);});if(bb.isEmpty())bb.expandByObject(root);bb.getCenter(fitC);fitR=bb.getSize(new THREE.Vector3()).length()/2;items.forEach(function(o){o.m.position.copy(o.home).addScaledVector(o.off,cur);});}
  var mode=opt.mode||'radial',ex=opt.explode||0,cur=ex;target(mode);
  /* isometric: parallel projection; dist keeps its old meaning (half the view height = dist·tan15°) so pan and zoom work as before */
  var cam=new THREE.OrthographicCamera(-1,1,1,-1,1,R*200);var az=opt.az!==undefined?opt.az:Math.PI/4,el=opt.el!==undefined?opt.el:0.6155,zf=opt.dist||1,dist;fit();look.copy(fitC);dist=fitR/Math.sin(15*Math.PI/180)*zf/Math.min(1,W/H);
  function place(){var want=fitR/Math.sin(15*Math.PI/180)*zf/Math.min(1,W/H);dist+=(want-dist)*0.08;look.lerp(fitC.clone().add(pv),0.08);var hh=dist*Math.tan(15*Math.PI/180),a=W/H,D=fitR*6+R*4;cam.left=-hh*a;cam.right=hh*a;cam.top=hh;cam.bottom=-hh;cam.near=1;cam.far=D+R*40;cam.updateProjectionMatrix();cam.position.set(look.x+D*Math.cos(el)*Math.sin(az),look.y+D*Math.sin(el),look.z+D*Math.cos(el)*Math.cos(az));cam.lookAt(look);}
  var spin=!!opt.spin,drag=null,pv=new THREE.Vector3(),rc=new THREE.Raycaster();
  function ndc(e){var r=host.getBoundingClientRect();return new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);}
  /* the point under the pointer on the plane through the look point */
  function under(e){rc.setFromCamera(ndc(e),cam);var n=cam.getWorldDirection(new THREE.Vector3()),pl=new THREE.Plane().setFromNormalAndCoplanarPoint(n,look),p=new THREE.Vector3();return rc.ray.intersectPlane(pl,p)?p:look.clone();}
  host.addEventListener('contextmenu',function(e){e.preventDefault();});
  host.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,az:az,el:el,pan:e.shiftKey||e.button===2,pv:pv.clone()};host.setPointerCapture(e.pointerId);});
  host.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(drag.pan){var k=2*dist*Math.tan(15*Math.PI/180)/H,rt=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0),up=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1);pv.copy(drag.pv).addScaledVector(rt,-dx*k).addScaledVector(up,dy*k);look.copy(fitC).add(pv);}
    else{az=drag.az-dx*0.008;el=Math.max(-1.2,Math.min(1.45,drag.el+dy*0.006));}});
  host.addEventListener('pointerup',function(){drag=null;});
  host.addEventListener('wheel',function(e){e.preventDefault();var f=Math.exp(e.deltaY*0.0012),z1=Math.max(0.004,Math.min(6,zf*f)),g=z1/zf;if(g===1)return;var p=under(e);pv.addScaledVector(p.sub(look),1-g);zf=z1;},{passive:false});
  /* double-click a part: fly in for a close-up of it; double-click empty space: back to the whole product */
  host.addEventListener('dblclick',function(e){rc.setFromCamera(ndc(e),cam);var hit=rc.intersectObjects(items.map(function(o){return o.m;}),false)[0];
    /* small parts are hard to hit exactly: fall back to the part whose centre is nearest the pointer */
    var obj=hit?hit.object:null;if(!obj){var r0=host.getBoundingClientRect(),best=36;items.forEach(function(o){var c0=new THREE.Box3().setFromObject(o.m).getCenter(new THREE.Vector3()).project(cam),sx=(c0.x+1)/2*r0.width+r0.left,sy=(1-c0.y)/2*r0.height+r0.top,d0=Math.hypot(sx-e.clientX,sy-e.clientY);if(c0.z<1&&d0<best){best=d0;obj=o.m;}});}
    if(!obj){pv.set(0,0,0);zf=1;return;}var bb=new THREE.Box3().setFromObject(obj),cc=bb.getCenter(new THREE.Vector3()),rr=Math.max(bb.getSize(new THREE.Vector3()).length()/2,1);pv.copy(cc).sub(fitC);zf=Math.max(0.004,Math.min(1,rr*2.2/fitR));spin=false;var sb=document.getElementById('bSpin');if(sb)sb.setAttribute('aria-pressed','false');});
  function frame(){if(spin&&!drag)az+=0.0018;cur+=(ex-cur)*0.08;
    /* cables are rebuilt once the parts settle; hidden while they move */
    if(cabOn){var kk=ex.toFixed(3)+'|'+uni.toFixed(3);if(Math.abs(ex-cur)>0.004){cg.visible=false;}else if(kk!==cabKey){cabKey=kk;cabBuild(ex);cg.visible=true;}else cg.visible=true;}items.forEach(function(o){o.m.position.copy(o.home).addScaledVector(o.off,cur);});place();ren.render(sc,cam);}
  function loop(){frame();requestAnimationFrame(loop);}
  window.addEventListener('resize',function(){W=host.clientWidth;H=host.clientHeight;ren.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix();});
  if(opt.still){cur=ex;dist=fitR/Math.sin(15*Math.PI/180)*zf/Math.min(1,W/H);look.copy(fitC);frame();}else loop();
  function hl(pid){cabHl(pid);items.forEach(function(o){var m=o.m.material,dim=pid&&o.it.pid!==pid,b0=o.it.sp&&o.it.sp.see!==false?0.35:1;m.transparent=!!dim||b0<1;m.opacity=dim?Math.min(0.12,b0):b0;m.depthWrite=!dim&&b0===1;});if(fm){fm.material.transparent=!!pid;fm.material.opacity=pid?0.15:1;}}
  return {hl:hl,geo:function(k){return cache[k]||(cache[k]=geo(G.geos[k]));},spin:function(v){spin=v;},explode:function(v){ex=v;fit();},uni:function(u){uni=u;target(mode);fit();},cables:function(on){cabOn=on;cg.visible=on;if(!on)cabKey=null;},mode:function(m){mode=m;target(m);fit();},reset:function(){az=opt.az!==undefined?opt.az:0.7;el=opt.el!==undefined?opt.el:0.42;zf=1;pv.set(0,0,0);},cats:cats};}

/* dashed circle + faint disc for a rotating part, in the part's own frame (also runs inside the exported page) */
function spinRing(sp,col){var G0=new THREE.Group(),G=new THREE.Group(),n=96;G0.add(G);if(sp.c)G.position.set(sp.c[0],sp.c[1],sp.c[2]);G0.userData.ring=1;
  /* the swept volume is a cylinder: a dashed circle at its top and at its bottom (one circle for a flat part) */
  var hh=(sp.h||0)/2,offs=hh>0.5?[-hh,hh]:[0],d=sp.r*Math.PI*2/36;
  offs.forEach(function(k){var pts=[];for(var i=0;i<=n;i++){var t=i/n*Math.PI*2,c=Math.cos(t)*sp.r,s=Math.sin(t)*sp.r;pts.push(sp.a===0?new THREE.Vector3(k,c,s):sp.a===1?new THREE.Vector3(c,k,s):new THREE.Vector3(c,s,k));}
    var ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineDashedMaterial({color:col,dashSize:d*0.6,gapSize:d*0.4}));ln.computeLineDistances();G.add(ln);
    var cg=new THREE.CircleGeometry(sp.r,64);if(sp.a===0){cg.rotateY(Math.PI/2);cg.translate(k,0,0);}else if(sp.a===1){cg.rotateX(-Math.PI/2);cg.translate(0,k,0);}else cg.translate(0,0,k);
    G.add(new THREE.Mesh(cg,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.04,side:THREE.DoubleSide,depthWrite:false})));});
  G.userData.ring=1;return G0;}
/* see-through that stays see-through: a depth-only copy first, so only the nearest surface is blended (dense models otherwise stack up and look solid) */
function seeMesh(m,op){var mt=m.material;mt.transparent=true;mt.opacity=op;mt.depthWrite=false;m.renderOrder=2;if(m.userData.pre)return;
  var pre=new THREE.Mesh(m.geometry,new THREE.MeshBasicMaterial({colorWrite:false,transparent:true,opacity:0,depthWrite:true,side:mt.side,polygonOffset:mt.polygonOffset,polygonOffsetFactor:mt.polygonOffsetFactor,polygonOffsetUnits:mt.polygonOffsetUnits}));
  pre.renderOrder=1;pre.userData.ring=1;pre.raycast=function(){};m.add(pre);m.userData.pre=pre;}
function seeThrough(root,op){var ms=[];root.traverse(function(o){if(!o.material||o.userData.ring)return;if(o.isMesh)ms.push(o);else if(o.isLineSegments){o.material.transparent=true;o.material.opacity=Math.min(o.material.opacity,0.25);}});ms.forEach(function(m){seeMesh(m,op);});}
/* English names for STEP: CAD tools want plain ASCII names. Own column first, then a built-in dictionary, then the model / id, then letter-by-letter */
var EN_PHRASE={'רדיו רשת':'Network radio','מצלמה':'Camera','מניפה שטוחה':'Flat fan nozzle','לוח בסיס + מחשב עזר':'Baseboard + companion computer','מתג רשת':'Network switch',
  'מערכת הנעה: מנוע, בקר מנוע ומדחף':'Propulsion: motor, ESC and propeller','מדחף מתקפל':'Folding propeller','שסתום חשמלי':'Solenoid valve','gps מדויק':'Precision GPS',
  'לידר תלת-ממדי':'3D lidar','מכ"מ גובה':'Altitude radar','קופסת אלקטרוניקה אטומה גדולה':'Large sealed electronics box','קופסת אלקטרוניקה':'Electronics box','כיסוי למצלמה':'Camera cover',
  'מפרק נירוסטה לצינור':'Stainless hose swivel','צינור לחץ':'Pressure hose','מודול כוח':'Power module','ממיר למחשב':'DC-DC converter for computer','ממיר לחיישנים':'DC-DC converter for sensors',
  'ממיר לרדיו ולמצלמה':'DC-DC converter for radio and camera','eft מסגרת ריסוס חקלאית שישייה':'EFT agricultural spray hexacopter frame','מסגרת ריסוס חקלאית שישייה':'Agricultural spray hexacopter frame',
  "כבל tether, קטע של 2 מ' על הרחפן":'Tether cable, 2 m section on drone','מודול tether על הרחפן':'Tether module on drone','מדחף קואקסיאלי':'Coaxial propeller',
  'שלדה בעיצוב עצמי':'Custom frame','מתאם קואקסיאלי':'Coaxial mount','תושבת קואקסיאלית':'Coaxial mount','רגלי נחיתה':'Landing gear','רגל נחיתה':'Landing leg','פנס עבודה':'Work light','פנסי עבודה':'Work lights',
  'נורת סטטוס':'Status light','פס לדים':'LED strip','תאורת ניווט':'Navigation lights','חיישן מרחק':'Distance sensor','מצלמת עומק':'Depth camera','סוללת גיבוי':'Backup battery','משאבת לחץ':'Pressure pump',
  'בקר טיסה':'Flight controller','בקר מנוע':'ESC','מחשב עזר':'Companion computer','לוח בסיס':'Baseboard','פלטת קירור':'Cooling plate','זרוע':'Arm','זרועות':'Arms','שלדה':'Frame','מסגרת':'Frame','גוף':'Body','מגן':'Guard','מגני מדחף':'Propeller guards','מגן מדחף':'Propeller guard'};
var EN_WORD={'מנוע':'motor','מנועים':'motors','מדחף':'propeller','מדחפים':'propellers','סוללה':'battery','סוללת':'battery','מיכל':'tank','משאבה':'pump','צינור':'hose','צינורות':'hoses','כבל':'cable','כבלים':'cables',
  'דיזה':'nozzle','דיזות':'nozzles','חרטום':'nozzle','קופסה':'box','קופסת':'box','מצלמה':'camera','מצלמת':'camera','חיישן':'sensor','חיישנים':'sensors','לחיישנים':'for sensors','מחשב':'computer','למחשב':'for computer','לוח':'board',
  'בקר':'controller','ממיר':'converter','מתג':'switch','שסתום':'valve','רדיו':'radio','לרדיו':'for radio','אנטנה':'antenna','אנטנות':'antennas','לידר':'lidar','מכ"מ':'radar','רשת':'network','מודול':'module','כוח':'power','חשמל':'power','חשמלי':'electric',
  'לחץ':'pressure','מים':'water','גובה':'altitude','מרחק':'distance','עומק':'depth','שלדה':'frame','מסגרת':'frame','זרוע':'arm','זרועות':'arms','רגל':'leg','רגליים':'legs','רגלי':'legs','נחיתה':'landing','גוף':'body','מגן':'guard','מגנים':'guards',
  'כיסוי':'cover','מכסה':'lid','תושבת':'mount','מתאם':'adapter','מפרק':'swivel','ציר':'axis','פלטה':'plate','פלטת':'plate','קירור':'cooling','מאוורר':'fan','פנס':'light','פנסי':'lights','נורה':'light','נורת':'light','תאורה':'lighting','תאורת':'lighting',
  'לד':'LED','לדים':'LEDs','סטטוס':'status','ניווט':'navigation','הבהוב':'strobe','עבודה':'work','עליון':'upper','עליונה':'upper','תחתון':'lower','תחתונה':'lower','קדמי':'front','קדמית':'front','אחורי':'rear','אחורית':'rear','ימין':'right','שמאל':'left',
  'גדול':'large','גדולה':'large','קטן':'small','קטנה':'small','אטום':'sealed','אטומה':'sealed','מתקפל':'folding','מתקפלת':'folding','שטוח':'flat','שטוחה':'flat','מניפה':'fan','נירוסטה':'stainless','אלומיניום':'aluminium','קרבון':'carbon','פלסטיק':'plastic',
  'מדויק':'precision','ראשי':'main','ראשית':'main','גיבוי':'backup','עזר':'auxiliary','בסיס':'base','הרחפן':'drone','רחפן':'drone','על':'on','עם':'with','של':'of','קטע':'section','ו':'and','מערכת':'system','הנעה':'propulsion','ריסוס':'spray','חקלאית':'agricultural',
  'שישייה':'hexacopter','קואקסיאלי':'coaxial','קואקסיאלית':'coaxial','בעיצוב':'design','עצמי':'custom','מומלץ':'recommended','חלופה':'alternative','תלת-ממדי':'3D','מ\'':'m','ס"מ':'cm','מ"מ':'mm','ק"ג':'kg','משקולת':'weight','איזון':'balance','דוק':'dock','תחנה':'station','תצורה':'configuration','קונפ':'config','קונפיגורציה':'configuration','טיפה':'drop','גרסה':'version','חדש':'new','חדשה':'new','ישן':'old','סופי':'final','סופית':'final','ניסיון':'test','בדיקה':'test','מעטפת':'shell','צורה':'shape','אופציה':'option','חלופה':'option','סקיצה':'sketch','הרכבה':'assembly','מודל':'model','חלק':'part','רכיב':'component','דגם':'model','שמאלי':'left','ימני':'right','מרכזי':'center'};
var EN_STOP={'on':1,'with':1,'of':1,'and':1};
var HE_RE=/[\u0590-\u05ff]/,HE_TR={'א':'a','ב':'b','ג':'g','ד':'d','ה':'h','ו':'v','ז':'z','ח':'ch','ט':'t','י':'y','כ':'k','ך':'kh','ל':'l','מ':'m','ם':'m','נ':'n','ן':'n','ס':'s','ע':'a','פ':'p','ף':'f','צ':'tz','ץ':'tz','ק':'k','ר':'r','ש':'sh','ת':'t'};
function asciiOnly(s){s=String(s==null?'':s).replace(/[\u0591-\u05c7]/g,'').replace(/[\u05d0-\u05ea]/g,function(c){return HE_TR[c]||'';}).replace(/°/g,'deg').replace(/[×✕]/g,'x').replace(/[Øø⌀]/g,'D').replace(/[״“”]/g,'"').replace(/[׳‘’]/g,"'").replace(/[–—−]/g,'-').replace(/µ/g,'u').replace(/²/g,'2').replace(/³/g,'3').replace(/±/g,'+-');
  try{s=s.normalize('NFKD');}catch(e){}return s.replace(/[^\x20-\x7e]/g,'').replace(/\s+/g,' ').replace(/\(\s*\)/g,'').trim();}
function enPhrase(s){var raw=String(s||'').replace(/\s+/g,' ').trim();if(!raw)return '';if(!HE_RE.test(raw))return asciiOnly(raw);
  var tail='',m=raw.match(/^(.*?)\s*(\([^()]*\))?\s*$/),core=m[1],par=m[2]||'';var low=core.toLowerCase().replace(/[\s\d.,°x×A-Za-z]+$/,function(x){tail=core.slice(core.length-x.length);return '';}).trim();
  if(EN_PHRASE[low]){var r=EN_PHRASE[low]+(tail?' '+tail.trim():'')+(par?' '+(HE_RE.test(par)?'('+(enPhrase(par.slice(1,-1))||'')+')':par):'');return asciiOnly(r);}
  /* word by word; Hebrew puts the noun first ("camera depth"), so each run of plain words is read backwards ("depth camera") */
  var ok=true,toks=raw.split(/(\s+|[,:;+/()\-]+)/),run=[],out=[],pend='';
  function flush(){if(run.length){out.push(run.reverse().join(' ')+pend);run=[];}pend='';}
  toks.forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){if(!run.length)out.push(w);else pend=w;return;}
    if(!HE_RE.test(w)){flush();out.push(w);return;}
    var k=w.replace(/^["'׳״]+|["'׳״]+$/g,''),e=EN_WORD[k]||EN_PHRASE[k],pre='';
    if(!e&&k.length>1&&EN_WORD[k.slice(1)]){var c=k.charAt(0);if(c==='ו'){pre='and ';e=EN_WORD[k.slice(1)];}else if(c==='ל'){pre='for ';e=EN_WORD[k.slice(1)];}else if(c==='ה'){e=EN_WORD[k.slice(1)];}}
    if(!e){ok=false;return;}
    if(pre||EN_STOP[e]||/^for /.test(e)){flush();out.push(' '+pre+e+' ');return;}
    run.push(e);pend='';});
  flush();if(!ok)return '';var r=asciiOnly(out.join(''));return r?r.charAt(0).toUpperCase()+r.slice(1):'';}
function autoEn(p){var a=enPhrase(p.name);if(a)return a;if(p.model&&!HE_RE.test(p.model))return asciiOnly(p.model);if(p.id&&!HE_RE.test(p.id))return asciiOnly(p.id.replace(/[_-]+/g,' '));return asciiOnly(p.name)||'part';}
function partEn(p){return (p.nameEn&&asciiOnly(p.nameEn))||autoEn(p);}
function textEn(s){return enPhrase(s)||asciiOnly(s);}
/* STEP (AP214) of the configuration as placed: one product per part (faceted solid in the part's own frame), one assembly placing every copy; Z up, mm */
function stepText(o){o=o||{};var pr=prState(),fid=framePartId(),off=pr.off||{},L=[],n=0,MAXT=15000;function E(x){n++;L.push('#'+n+'='+x+';');return '#'+n;}
  function f(v){if(Math.abs(v)<1e-9)v=0;var r=v.toFixed(4).replace(/0+$/,'');return r;}
  function S(x){return "'"+asciiOnly(x).replace(/'/g,"''").replace(/\\/g,'\\\\').replace(/[^\x20-\x7e]+/g,function(m){var hx='';for(var i=0;i<m.length;i++)hx+=('000'+m.charCodeAt(i).toString(16).toUpperCase()).slice(-4);return '\\X2\\'+hx+'\\X0\\';})+"'";}
  function cv(a){return [a[0],-a[2],a[1]];}
  function pt(a){return E("CARTESIAN_POINT('',("+f(a[0])+','+f(a[1])+','+f(a[2])+'))');}
  function dir(a){return E("DIRECTION('',("+f(a[0])+','+f(a[1])+','+f(a[2])+'))');}
  var ac=E("APPLICATION_CONTEXT('core data for automotive mechanical design processes')");E("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+ac+")");
  var pc=E("PRODUCT_CONTEXT(''," +ac+",'mechanical')"),pdc=E("PRODUCT_DEFINITION_CONTEXT('part definition',"+ac+",'design')");
  var u1=E("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),u2=E("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u3=E("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())");
  var um=E("UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-03),"+u1+",'distance_accuracy_value','confusion accuracy')");
  var ctx=E("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT(("+um+"))GLOBAL_UNIT_ASSIGNED_CONTEXT(("+u1+","+u2+","+u3+"))REPRESENTATION_CONTEXT('Context #1','3D Context with UNIT and UNCERTAINTY'))");
  var styled=[];
  function prod(name){var p=E('PRODUCT('+S(name)+','+S(name)+",'',("+pc+'))'),pf=E("PRODUCT_DEFINITION_FORMATION('',''," +p+')'),pd=E("PRODUCT_DEFINITION('design',''," +pf+','+pdc+')'),pds=E("PRODUCT_DEFINITION_SHAPE('',''," +pd+')');E("PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,("+p+'))');
    var ax=E("AXIS2_PLACEMENT_3D('',"+pt([0,0,0])+','+dir([0,0,1])+','+dir([1,0,0])+')'),sr=E("SHAPE_REPRESENTATION('',("+ax+'),'+ctx+')');E('SHAPE_DEFINITION_REPRESENTATION('+pds+','+sr+')');return {pd:pd,ax:ax,sr:sr,items:[ax],line:parseInt(sr.slice(1),10)-1};}
  /* triangles (app frame, Y up) -> faceted solid (Z up) */
  function solid(name,pos,idx,col,P0){var nt=(idx?idx.length:pos.length/3)/3;if(nt>MAXT){var o=hxSimplify(pos,idx,MAXT),q=new Uint16Array(Uint8Array.from(atob(o.q),function(c){return c.charCodeAt(0);}).buffer),ii=Uint8Array.from(atob(o.i),function(c){return c.charCodeAt(0);}).buffer;
      pos=new Float32Array(q.length);for(var k=0;k<q.length;k++){var a=k%3;pos[k]=o.lo[a]+q[k]/65535*(o.hi[a]-o.lo[a]);}idx=o.i32?new Uint32Array(ii):new Uint16Array(ii);nt=idx.length/3;}
    /* each triangle = a planar FACE_SURFACE bounded by a POLY_LOOP (plain FACE entities are skipped by common readers) */
    var map=new Map(),faces=[];function vid(v){var x=pos[v*3],y=pos[v*3+1],z=pos[v*3+2],key=Math.round(x*1000)+','+Math.round(y*1000)+','+Math.round(z*1000),r=map.get(key);if(r===undefined){r={id:pt(cv([x,y,z])),p:cv([x,y,z])};map.set(key,r);}return r;}
    for(var t=0;t<nt;t++){var A=vid(idx?idx[t*3]:t*3),B=vid(idx?idx[t*3+1]:t*3+1),C=vid(idx?idx[t*3+2]:t*3+2);if(A===B||B===C||A===C)continue;
      var ux=B.p[0]-A.p[0],uy=B.p[1]-A.p[1],uz=B.p[2]-A.p[2],vx=C.p[0]-A.p[0],vy=C.p[1]-A.p[1],vz=C.p[2]-A.p[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,nl=Math.hypot(nx,ny,nz);if(nl<1e-9)continue;
      var pl=E("POLY_LOOP('',("+A.id+','+B.id+','+C.id+'))'),fb=E("FACE_OUTER_BOUND(''," +pl+',.T.)'),dn=E("DIRECTION('',("+f(nx/nl)+','+f(ny/nl)+','+f(nz/nl)+'))'),pn=E("PLANE(''," +E("AXIS2_PLACEMENT_3D(''," +A.id+','+dn+',$)')+')');
      faces.push(E("FACE_SURFACE('',("+fb+'),'+pn+',.T.)'));}
    if(!faces.length)return null;var cs=E("CLOSED_SHELL('',("+faces.join(',')+'))'),br=E('FACETED_BREP('+S(name)+','+cs+')'),fr=E("FACETED_BREP_SHAPE_REPRESENTATION('',("+br+'),'+ctx+')');E("SHAPE_REPRESENTATION_RELATIONSHIP('',''," +P0.sr+','+fr+')');
    style(br,col);return true;}
  function style(br,col){var c=new THREE.Color(col||'#b8bcc2'),cr=E("COLOUR_RGB(''," +f(c.r)+','+f(c.g)+','+f(c.b)+')'),fs=E("FILL_AREA_STYLE('',(" +E("FILL_AREA_STYLE_COLOUR(''," +cr+')')+'))'),ss=E("SURFACE_SIDE_STYLE('',(" +E('SURFACE_STYLE_FILL_AREA('+fs+')')+'))');
    styled.push(E("STYLED_ITEM('color',("+E('PRESENTATION_STYLE_ASSIGNMENT(('+E('SURFACE_STYLE_USAGE(.BOTH.,'+ss+')')+'))')+'),'+br+')'));}
  /* blocks as real solids (B-rep with planar and cylindrical faces) that CAD opens as editable bodies: faces can be measured and mated */
  function nrm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l];}
  function brep(name,faces,col,P0){var cs=E("CLOSED_SHELL('',("+faces.join(',')+'))'),br=E('MANIFOLD_SOLID_BREP('+S(name)+','+cs+')'),fr=E("ADVANCED_BREP_SHAPE_REPRESENTATION('',("+br+'),'+ctx+')');E("SHAPE_REPRESENTATION_RELATIONSHIP('',''," +P0.sr+','+fr+')');style(br,col);return true;}
  function boxSolid(name,hs,col,P0){var VP={},EC={};
    function vp(b){var k=b.join('');if(!VP[k]){var c=[b[0]?hs[0]:-hs[0],b[1]?hs[1]:-hs[1],b[2]?hs[2]:-hs[2]];VP[k]={c:c,id:E("VERTEX_POINT(''," +pt(c)+')')};}return VP[k];}
    function oe(A,B){var ka=A.c.join(','),kb=B.c.join(','),key=ka<kb?ka+'|'+kb:kb+'|'+ka,e=EC[key];if(!e){var d=[B.c[0]-A.c[0],B.c[1]-A.c[1],B.c[2]-A.c[2]],l=Math.hypot(d[0],d[1],d[2]),ln=E("LINE(''," +pt(A.c)+','+E("VECTOR(''," +dir(nrm(d))+','+f(l)+')')+')');e=EC[key]={s:A,id:E("EDGE_CURVE(''," +A.id+','+B.id+','+ln+',.T.)')};}return E("ORIENTED_EDGE('',*,*,"+e.id+','+(e.s===A?'.T.':'.F.')+')');}
    var F=[[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[0,0,0],[0,1,0],[1,1,0],[1,0,0]]];
    var faces=F.map(function(q){var v=q.map(vp),u=[v[1].c[0]-v[0].c[0],v[1].c[1]-v[0].c[1],v[1].c[2]-v[0].c[2]],w=[v[2].c[0]-v[1].c[0],v[2].c[1]-v[1].c[1],v[2].c[2]-v[1].c[2]],n=nrm([u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]);
      var lp=E("EDGE_LOOP('',("+[0,1,2,3].map(function(i){return oe(v[i],v[(i+1)%4]);}).join(',')+'))'),pl=E("PLANE(''," +E("AXIS2_PLACEMENT_3D(''," +pt(v[0].c)+','+dir(n)+','+dir(nrm(u))+')')+')');
      return E("ADVANCED_FACE('',("+E("FACE_OUTER_BOUND(''," +lp+',.T.)')+'),'+pl+',.T.)');});
    return brep(name,faces,col,P0);}
  function cylSolid(name,A,R,r,hh,col,P0){function at(k,s){return [A[0]*k+R[0]*s,A[1]*k+R[1]*s,A[2]*k+R[2]*s];}
    var ct=at(hh,0),cb=at(-hh,0),vt=E("VERTEX_POINT(''," +pt(at(hh,r))+')'),vb=E("VERTEX_POINT(''," +pt(at(-hh,r))+')'),dA=dir(A),dR=dir(R);
    var ctl=E("CIRCLE(''," +E("AXIS2_PLACEMENT_3D(''," +pt(ct)+','+dA+','+dR+')')+','+f(r)+')'),cbl=E("CIRCLE(''," +E("AXIS2_PLACEMENT_3D(''," +pt(cb)+','+dA+','+dR+')')+','+f(r)+')');
    var et=E("EDGE_CURVE(''," +vt+','+vt+','+ctl+',.T.)'),eb=E("EDGE_CURVE(''," +vb+','+vb+','+cbl+',.T.)'),es=E("EDGE_CURVE(''," +vb+','+vt+','+E("LINE(''," +pt(at(-hh,r))+','+E("VECTOR(''," +dA+','+f(2*hh)+')')+')')+',.T.)');
    function O(e,s){return E("ORIENTED_EDGE('',*,*,"+e+','+(s?'.T.':'.F.')+')');}
    var top=E("ADVANCED_FACE('',("+E("FACE_OUTER_BOUND(''," +E("EDGE_LOOP('',("+O(et,1)+'))')+',.T.)')+'),'+E("PLANE(''," +E("AXIS2_PLACEMENT_3D(''," +pt(ct)+','+dA+','+dR+')')+')')+',.T.)');
    var bot=E("ADVANCED_FACE('',("+E("FACE_OUTER_BOUND(''," +E("EDGE_LOOP('',("+O(eb,0)+'))')+',.T.)')+'),'+E("PLANE(''," +E("AXIS2_PLACEMENT_3D(''," +pt(cb)+','+dA+','+dR+')')+')')+',.F.)');
    var side=E("ADVANCED_FACE('',("+E("FACE_OUTER_BOUND(''," +E("EDGE_LOOP('',("+[O(eb,1),O(es,1),O(et,0),O(es,0)].join(',')+'))')+',.T.)')+'),'+E("CYLINDRICAL_SURFACE(''," +E("AXIS2_PLACEMENT_3D(''," +pt(cb)+','+dA+','+dR+')')+','+f(r)+')')+',.T.)');
    return brep(name,[top,bot,side],col,P0);}
  /* a table block in the part's own frame (app Y up -> STEP Z up): length X, width -> Y, height -> Z */
  function blockSolid(p,Pp){var sz=psize(p),ca=cylAxis(p),nm=Pp.nm,col=skColor(p);if(ca<0)return boxSolid(nm,[sz[0]/2,sz[2]/2,sz[1]/2],col,Pp);
    var A=ca===0?[1,0,0]:ca===1?[0,0,1]:[0,1,0],R=ca===0?[0,1,0]:[1,0,0];return cylSolid(nm,A,R,Math.max(sz[(ca+1)%3],sz[(ca+2)%3])/2,sz[ca]/2,col,Pp);}
  var title=textEn(pr.title||(P.name+' '+(P.work.name||'')))||'Assembly',AS=prod(title),used={},parts={},rx=new THREE.Matrix4().makeRotationX(Math.PI/2),rxi=new THREE.Matrix4().makeRotationX(-Math.PI/2),cnt=0;
  /* one unique English product name per part (same names would merge into one file in CAD) */
  function pname(p){var b=partEn(p),nm=b,k=2;while(used[nm.toLowerCase()])nm=b+' '+(k++);used[nm.toLowerCase()]=1;var Pp=prod(nm);Pp.nm=nm;return Pp;}
  function ilabel(i,p,Pp){var l=i.label||'';if(l&&p.name&&l.indexOf(p.name)===0)return Pp.nm+l.slice(p.name.length);return l?textEn(l):Pp.nm;}
  function place(Pp,label,p,q,k){var na=E('NEXT_ASSEMBLY_USAGE_OCCURRENCE('+S('i'+k)+','+S(label)+",''," +AS.pd+','+Pp.pd+',$)'),pds=E("PRODUCT_DEFINITION_SHAPE('',''," +na+')');
    var M=rx.clone().multiply(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion(q[0],q[1],q[2],q[3]))).multiply(rxi),e=M.elements;
    var ax=E("AXIS2_PLACEMENT_3D('',"+pt(cv(p))+','+dir([e[8],e[9],e[10]])+','+dir([e[0],e[1],e[2]])+')'),it=E("ITEM_DEFINED_TRANSFORMATION('',''," +Pp.ax+','+ax+')');AS.items.push(ax);
    var rr=E("(REPRESENTATION_RELATIONSHIP('',''," +Pp.sr+','+AS.sr+')REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION('+it+')SHAPE_REPRESENTATION_RELATIONSHIP())');E('CONTEXT_DEPENDENT_SHAPE_REPRESENTATION('+rr+','+pds+')');}
  INST.forEach(function(i){var it=skItem(i.iid),p=i.part;if(!it||p.id===fid||off[p.id])return;var Pp=parts[p.id];
    if(Pp===undefined&&o.blocks){Pp=pname(p);if(!blockSolid(p,Pp))Pp=null;parts[p.id]=Pp;}
    if(Pp===undefined){Pp=pname(p);var g;if(p.mesh&&geo[p.mesh.id])g=transformGeo(geo[p.mesh.id],p.mesh,true);else{var sz=psize(p),ca=cylAxis(p);if(ca>=0){var rad=Math.max(sz[(ca+1)%3],sz[(ca+2)%3])/2;g=new THREE.CylinderGeometry(rad,rad,sz[ca],40);if(ca===0)g.rotateZ(PI/2);else if(ca===2)g.rotateX(PI/2);}else g=new THREE.BoxGeometry(sz[0],sz[1],sz[2]);}
      if(!solid(Pp.nm,g.attributes.position.array,g.index?g.index.array:null,skColor(p),Pp))Pp=null;parts[p.id]=Pp;}
    if(Pp){cnt++;place(Pp,ilabel(i,p,Pp),it.p,it.q||[0,0,0,1],cnt);}});
  if(shell.n&&pr.frame!==false){var FP=prod('Frame');if(solid('Frame',shell.T,null,'#d9dcd4',FP)){cnt++;place(FP,'Frame',[0,0,0],[0,0,0,1],cnt);}}
  /* the assembly's shape lists every placement its parts are moved to (strict readers such as SolidWorks expect this) */
  L[AS.line]=AS.sr+"=SHAPE_REPRESENTATION('',("+AS.items.join(',')+'),'+ctx+');';
  if(styled.length)E("MECHANICAL_DESIGN_GEOMETRIC_PRESENTATION_REPRESENTATION('',("+styled.join(',')+'),'+ctx+')');
  var now=new Date().toISOString().slice(0,19);
  return {n:cnt,text:'ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION((\'Config Studio assembly\'),\'2;1\');\nFILE_NAME('+S(safeName(title)+'.step')+",'"+now+"',(''),(''),'Config Studio "+VERSION+"','Config Studio','');\nFILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));\nENDSEC;\nDATA;\n"+L.join('\n')+'\nENDSEC;\nEND-ISO-10303-21;\n',title:title};}
function stepExport(blocks){toast(t('tStepBusy'));setTimeout(function(){try{var r=stepText({blocks:blocks===true});if(!r.n){toast(t('tStepNone'));return;}saveFile(safeName(r.title)+(blocks===true?'-blocks':'')+'.step',new Blob([r.text],{type:'application/step'}),false).then(function(){toast(t('tStepDone',r.n));});}catch(e){console.error('step export',e);toast('STEP ✕');}},30);}
/* the viewer that runs inside the exported page (kept as a real function so it is syntax-checked here) */
function hxViewer(){
  (function(){var hero=document.querySelector('.hero'),tb=document.querySelector('.tb'),last=0;if(!hero)return;
    /* hero + the parts bar under it fill the first screen */
    function fit(){var h=innerWidth>1000?Math.max(560,Math.round(innerHeight-(tb?tb.offsetHeight:0)-6)):0;
      if(h===last)return;last=h;hero.style.height=h?h+'px':'';hero.style.minHeight=h?'0':'';setTimeout(function(){window.dispatchEvent(new Event('resize'));},0);}
    fit();addEventListener('resize',function(){setTimeout(fit,0);});setTimeout(fit,300);setTimeout(fit,1500);})();
  var D=JSON.parse(document.getElementById('hxd').textContent),byId={},LINK=[],CACHE={},G=D.geo;D.views.forEach(function(v){byId[v.id]=v;});
  var host=document.getElementById('v3'),V=null;
  if(host&&window.THREE)V=hx3d(host,G,{spin:true,explode:0,mode:'radial',cables:false,cache:CACHE,az:D.a0?D.a0.az:undefined,el:D.a0?D.a0.el:undefined});
  /* the projections share one zoom: zooming one zooms all of them; the 3D card keeps its own */
  function zoomAll(f,src,e){var at=src?src.zoom(f,e):null;LINK.forEach(function(o){if(o!==src)o.zoom(f,null,at);});}
  function resetAll(){LINK.forEach(function(o){o.reset();});}
  [].forEach.call(document.querySelectorAll('[data-view]'),function(h){var v=byId[h.getAttribute('data-view')];if(!v)return;
    if(!window.THREE){h.innerHTML='<p class="no3">3D needs an internet connection the first time (three.js).</p>';return;}
    var zl=h.parentNode.querySelector('.zl'),o=hx3d(h,G,{ortho:v,mm:D.mm,cables:false,cache:CACHE,link:zoomAll,onZoom:function(z){if(zl)zl.textContent='×'+z.toFixed(1);}});LINK.push(o);h.addEventListener('dblclick',resetAll);});
  [].forEach.call(document.querySelectorAll('.win'),function(w){[].forEach.call(w.querySelectorAll('[data-z]'),function(b){b.addEventListener('click',function(){var z=b.getAttribute('data-z');if(z==='0')resetAll();else zoomAll(z==='+'?1.25:0.8,null,null);});});});
  /* the 3D card: its own zoom, Live Spin, assembled / exploded */
  if(V){
    var sp=document.getElementById('bSpin'),bEx=document.getElementById('bEx');
    sp.addEventListener('click',function(){var on=sp.getAttribute('aria-pressed')!=='true';sp.setAttribute('aria-pressed',String(on));V.spin(on);});
    /* one Explode toggle: pressed = exploded, with the distance slider under it; pressed again = back together */
    var exS=document.getElementById('exS'),exD=document.getElementById('exD');
    bEx.addEventListener('click',function(){var on=bEx.getAttribute('aria-pressed')!=='true';bEx.setAttribute('aria-pressed',String(on));V.explode(on?+exD.value:0);exS.hidden=!on;});
    exD.addEventListener('input',function(){V.explode(+exD.value);});
    var bc=document.getElementById('bCab');if(bc)bc.addEventListener('click',function(){var on=bc.getAttribute('aria-pressed')!=='true';bc.setAttribute('aria-pressed',String(on));V.cables(on);LINK.forEach(function(o){o.cables(on);});});
    var r3=document.getElementById('b3r');if(r3)r3.addEventListener('click',function(){V.reset();});}
  else if(host)host.innerHTML='<p class="no3">3D needs an internet connection the first time (three.js).</p>';
  /* bottom toolbar: rest on a part for 3 s and it turns in a small window, posed as it sits in the product; any mouse move hides it */
  var tip=document.getElementById('tip'),tipC=document.getElementById('tipC'),tipT=document.getElementById('tipT'),timer=null,pr=null;
  var hlNow=null,stick=null;function hlSet(pid){if(pid===hlNow)return;hlNow=pid;if(V)V.hl(pid);LINK.forEach(function(o){o.hl(pid);});}
  function hide(){if(tip.classList.contains('on')){tip.classList.remove('on');if(pr)pr.stop();}}
  function show(chip){if(!V)return;var it=G.inst[+chip.getAttribute('data-i')],r=chip.getBoundingClientRect();tipT.textContent=chip.getAttribute('data-name');
    tip.style.left=Math.max(12,Math.min(window.innerWidth-292,r.left+r.width/2-140))+'px';tip.style.top=Math.max(8,r.top-262)+'px';tip.classList.add('on');hlSet(it.pid);
    if(!pr)pr=hxPrev(tipC);pr.show(V.geo(it.g),it.q,it.c);}
  [].forEach.call(document.querySelectorAll('.chip'),function(ch){
    ch.addEventListener('pointerenter',function(){clearTimeout(timer);hlSet(G.inst[+ch.getAttribute('data-i')].pid);timer=setTimeout(function(){show(ch);},1000);});
    ch.addEventListener('pointermove',function(){hide();clearTimeout(timer);timer=setTimeout(function(){show(ch);},1000);});
    ch.addEventListener('pointerleave',function(){clearTimeout(timer);hide();hlSet(stick);});
    /* a click keeps the part picked: it stays highlighted and its size shows in the projections; click again to let go */
    ch.addEventListener('click',function(){var pid=G.inst[+ch.getAttribute('data-i')].pid;stick=stick===pid?null:pid;[].forEach.call(document.querySelectorAll('.chip'),function(o){o.setAttribute('aria-pressed',String(!!stick&&G.inst[+o.getAttribute('data-i')].pid===stick));});hlNow=undefined;hlSet(stick);});});
  document.addEventListener('pointermove',function(e){if(!e.target.closest||!e.target.closest('.chip')){hide();hlSet(stick);}});
  function hxPrev(cv){var ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));ren.setSize(280,240,false);
    var sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0xd9dcd4,0.8));var dl=new THREE.DirectionalLight(0xffffff,0.55);dl.position.set(0.6,1,0.8);sc.add(dl);
    var turn=new THREE.Group(),pose=new THREE.Group();turn.add(pose);sc.add(turn);var cam=new THREE.PerspectiveCamera(30,280/240,1,1e6),raf=0,mesh=null;
    /* a small axis cross: Y up, so the pose in space reads clearly */
    function loop(){turn.rotation.y+=0.012;ren.render(sc,cam);raf=requestAnimationFrame(loop);}
    return {show:function(g,q,c){if(mesh){pose.remove(mesh);mesh.material.dispose();}g.computeBoundingSphere();var bs=g.boundingSphere;mesh=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));mesh.position.copy(bs.center).multiplyScalar(-1);
        pose.quaternion.set(q[0],q[1],q[2],q[3]);var holder=new THREE.Group();pose.add(mesh);
        var r=bs.radius||1,d=r/Math.sin(15*Math.PI/180)*1.1;cam.position.set(0,d*0.38,d*0.92);cam.lookAt(0,0,0);cam.near=d/100;cam.far=d*10;cam.updateProjectionMatrix();turn.rotation.y=0;cancelAnimationFrame(raf);loop();},
      stop:function(){cancelAnimationFrame(raf);}};}
  var rv=[].slice.call(document.querySelectorAll('.rv'));if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});},{threshold:0.08});rv.forEach(function(e){io.observe(e);});}else rv.forEach(function(e){e.classList.add('on');});}
function hxEsc(s){return scEsc(s);}
function hxPage(d){var rtl=d.lang==='he',T=d.T,E=hxEsc,dl=0,
  /* front top-left, top top-right, side wide below (the grid runs right-to-left in Hebrew) */
  ord=rtl?['top','front','side']:['front','top','side'],ortho=d.views.slice().sort(function(a,b){return ord.indexOf(a.id)-ord.indexOf(b.id);});
  var zb='<div class="zb"><button type="button" data-z="+" aria-label="zoom in">+</button><button type="button" data-z="-" aria-label="zoom out">−</button><button type="button" data-z="0" aria-label="'+E(T.reset)+'">⟲</button></div>';
  var win=function(v,cls){dl+=70;return '<figure class="bz rv '+(cls||'')+'" style="--d:'+dl+'ms"><div class="core win"><div class="wh"><span class="tag">'+E(v.lab)+'</span><span class="zl">×1.0</span></div><div class="cv" data-view="'+v.id+'"></div>'+zb+'</div></figure>';};
  var chips=d.tb.map(function(c,ix){var prev=ix>0?d.tb[ix-1].cat:null;return (c.cat!==prev?'<span class="tcat">'+E(c.cat)+'</span>':'')+'<button type="button" class="chip" data-i="'+c.i+'" data-name="'+E(c.name)+'"><i style="background:'+c.c+'">'+(c.num||'')+'</i><span>'+E(c.name)+(c.n>1?' <b>×'+c.n+'</b>':'')+'</span></button>';}).join('');
  var key=d.key.length?'<section class="keys"><div class="bz rv"><div class="core pad"><span class="eb">'+E(T.key)+'</span><div class="kg">'+d.key.map(function(k){return '<div class="kr"><svg viewBox="0 0 10 4" aria-hidden="true">'+k.svg+'</svg><span>'+E(k.lab)+'</span></div>';}).join('')+'</div></div></div></section>':'';
  var hasCab=d.geo&&d.geo.cables&&d.geo.cables.length;
  var pill='<div class="pill"><button type="button" id="bSpin" aria-pressed="true"><i class="dot"></i>'+E(T.spin)+'</button>'+(hasCab?'<i class="sep"></i><button type="button" id="bCab" aria-pressed="false"><i class="dot"></i>'+E(T.cab)+'</button>':'')+'<i class="sep"></i><button type="button" id="bEx" aria-pressed="false">'+E(T.exp)+'</button><i class="sep"></i><button type="button" id="b3r" aria-label="'+E(T.reset)+'">⟲</button>'
    +'</div><div class="exs" id="exS" hidden><label><span>'+E(T.exD)+'</span><input type="range" id="exD" min="0.2" max="3" step="0.05" value="1"></label></div>';
  var tbH=d.tb.length?86:0;
  var css=':root{--bg:#eef0f2;--ink:#15171a;--mute:#5d636b;--soft:#f3f5f7;--card:#fff;--stage:#f7f8f6;--acc:#2c4f9e;--spring:cubic-bezier(.32,.72,0,1);--tb:'+tbH+'px}*{box-sizing:border-box}'
   +'body{margin:0;background:var(--bg);color:var(--ink);font-family:Rubik,"Heebo",system-ui,sans-serif;-webkit-font-smoothing:antialiased}'
   +'.nav{position:fixed;top:22px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:4px;padding:6px;background:rgba(255,255,255,.72);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-radius:999px;box-shadow:0 10px 40px -14px rgba(20,30,50,.22),inset 0 0 0 1px rgba(0,0,0,.05);z-index:10;max-width:calc(100% - 32px)}'
   +'.nav b{padding:9px 16px;border-radius:999px;background:var(--ink);color:#fff;font-weight:500;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:40vw}.nav span{padding:9px 14px;font-size:13px;color:var(--mute);white-space:nowrap}'
   +'.wrap{width:min(100% - 80px,1600px);margin:0 auto}.hero{height:calc(100dvh - var(--tb));min-height:620px;padding:92px 0 10px;display:grid;grid-template-columns:1.5fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:18px;padding-top:24px}'
   +'.bz{margin:0;background:rgba(0,0,0,.035);border-radius:32px;padding:7px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.04);min-height:0;display:flex}'
   +'.core{flex:1;min-width:0;min-height:0;background:var(--card);border-radius:calc(32px - 7px);box-shadow:inset 0 1px 1px rgba(255,255,255,.9),0 30px 60px -32px rgba(20,30,50,.2);position:relative;overflow:hidden}'
   +'.rv{opacity:0;transform:translateY(40px);filter:blur(8px);transition:opacity .9s var(--spring) var(--d,0ms),transform .9s var(--spring) var(--d,0ms),filter .9s var(--spring) var(--d,0ms)}.rv.on{opacity:1;transform:none;filter:none}'
   +'.main{grid-row:1/3;grid-column:1}.main>.core{display:flex;flex-direction:column;padding:32px 36px 0}.top3{grid-column:2/4}'
   +'.eb{align-self:flex-start;display:inline-block;font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;padding:5px 12px;border-radius:999px;background:#e9edf5;color:var(--acc);font-weight:500}'
   +'h1{font-size:clamp(34px,3.6vw,60px);line-height:1;font-weight:800;letter-spacing:-.02em;margin:18px 0 12px}.sub{font-size:15.5px;color:var(--mute);max-width:40em;line-height:1.6;margin:0;white-space:pre-line;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}'
   +'.d3{flex:1;min-height:220px;margin:20px -36px 0;background:radial-gradient(110% 90% at 50% 45%,#fff 0,var(--stage) 70%);border-top:1px solid rgba(0,0,0,.04);position:relative}#v3{position:absolute;inset:0;cursor:grab;touch-action:none}#v3:active{cursor:grabbing}#v3 canvas{display:block;width:100%!important;height:100%!important}'
   +'.no3{position:absolute;inset:0;display:grid;place-items:center;color:var(--mute);font-size:13px;margin:0}'
   +'.hd{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.pill{position:relative;z-index:3;display:flex;align-items:center;gap:4px;padding:5px;border-radius:999px;background:rgba(255,255,255,.82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 10px 30px -14px rgba(20,30,50,.3),inset 0 0 0 1px rgba(0,0,0,.05);font-size:12.5px;white-space:nowrap}'
   +'.pill button{font:inherit;border:0;background:transparent;padding:8px 14px;border-radius:999px;color:#4a4f57;cursor:pointer;display:flex;align-items:center;gap:8px;transition:background .5s var(--spring),color .5s var(--spring),transform .4s var(--spring)}.pill button:active{transform:scale(.96)}.pill button[aria-pressed=true]{background:var(--ink);color:#fff}'
   +'.dot{width:8px;height:8px;border-radius:50%;background:#9aa0a6}[aria-pressed=true] .dot{background:#5fd08a;box-shadow:0 0 0 3px rgba(95,208,138,.25)}.sep{width:1px;height:20px;background:rgba(0,0,0,.08);margin:0 4px}'
   +'.win{display:flex;flex-direction:column}.wh{position:absolute;top:14px;inset-inline:18px;display:flex;justify-content:space-between;align-items:center;z-index:2;pointer-events:none}.tag{font-size:10.5px;letter-spacing:.16em;padding:5px 11px;border-radius:999px;background:var(--soft);color:var(--mute);text-transform:uppercase}.zl{font-size:11px;color:var(--mute);font-variant-numeric:tabular-nums}'
   +'.d3 .wh{top:12px;inset-inline:18px}.cv{flex:1;min-height:0;cursor:grab;touch-action:none;position:relative}.cv canvas{display:block;width:100%!important;height:100%!important}.cv.grab{cursor:grabbing}.cv svg{width:100%;height:100%;display:block}'
   +'.zb{position:absolute;bottom:14px;inset-inline-start:14px;display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(243,245,247,.9);z-index:2}.zb button{font:inherit;width:30px;height:30px;border:0;border-radius:50%;background:#fff;color:#4a4f57;font-size:15px;cursor:pointer;transition:transform .5s var(--spring)}.zb button:hover{transform:scale(1.08)}.zb button:active{transform:scale(.94)}'
   +'.tb{position:relative;height:var(--tb);z-index:4;padding:8px 0 10px;display:flex;align-items:center}.tbin{flex:1;height:100%;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:rgba(255,255,255,.8);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 -6px 40px -18px rgba(20,30,50,.3),inset 0 0 0 1px rgba(0,0,0,.05);overflow-x:auto;scrollbar-width:thin}'
   +'.tcat{flex:0 0 auto;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#8a9098;padding:0 6px 0 10px}.chip{flex:0 0 auto;font:inherit;font-size:13px;display:flex;align-items:center;gap:8px;border:0;background:var(--soft);color:var(--ink);padding:6px 12px 6px 6px;border-radius:999px;cursor:default;transition:background .4s var(--spring),transform .4s var(--spring)}[dir=rtl] .chip{padding:6px 6px 6px 12px}'
   +'.chip{cursor:pointer}.chip[aria-pressed=true]{background:var(--ink);color:#fff}.chip[aria-pressed=true] b{color:#cfd3d8}.chip:hover{background:#e7eaee;transform:translateY(-1px)}.chip[aria-pressed=true]:hover{background:#2a2d31}.chip i{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:600;color:#fff;text-shadow:0 0 2px rgba(0,0,0,.4);box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}.chip b{font-weight:500;color:var(--mute)}'
   +'body.present .zb,body.present .zl{display:none}'
   +'.sbar{position:absolute;bottom:18px;left:50%;transform:translateX(-50%);z-index:2;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:var(--mute);font-variant-numeric:tabular-nums;pointer-events:none}.sbar i{display:block;height:6px;border:1.5px solid #5d636b;border-top:0}'
   +'.hint{position:absolute;top:14px;inset-inline-end:18px;font-size:11px;color:var(--mute)}'
   +'.exs[hidden]{display:none}.exs{flex-basis:100%;display:flex;flex-wrap:wrap;gap:8px 22px;padding:2px 6px}.exs label{display:flex;align-items:center;gap:10px;font-size:12px;color:var(--mute)}.exs input{width:150px;accent-color:var(--ink)}'
   +'#tip{position:fixed;top:0;width:280px;z-index:11;opacity:0;transform:translateY(12px) scale(.97);pointer-events:none;transition:opacity .45s var(--spring),transform .45s var(--spring)}#tip.on{opacity:1;transform:none}#tip .core{padding:0}#tip canvas{display:block;width:280px;height:240px}#tipT{position:absolute;top:12px;inset-inline:14px;font-size:12.5px;font-weight:500}'
   +'.keys{padding:40px 0}.pad{padding:28px}.kg{display:grid;grid-template-columns:repeat(4,1fr);gap:12px 28px;margin-top:16px}.kr{display:flex;align-items:center;gap:12px;font-size:14px;color:#33363b}.kr svg{width:46px;height:18px;flex:0 0 auto}'
   +'footer{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;font-size:12.5px;color:var(--mute);padding:18px 0 22px}footer .eb{align-self:center}'
   +'@media (max-width:1000px){.wrap{width:calc(100% - 32px)}.hero{height:auto;min-height:0;grid-template-columns:1fr;grid-template-rows:none;padding-top:88px}.main,.top3{grid-row:auto;grid-column:auto}.bz{min-height:56vh}.main{min-height:auto}.main>.core{padding:28px 24px 0}.d3{margin:20px -24px 0;min-height:60vh}.kg{grid-template-columns:1fr 1fr}.tb{padding:8px}.nav span{display:none}}'
   +'@media (prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;filter:none}*{transition:none!important}}'+d.css;
  return '<!doctype html><html lang="'+d.lang+'" dir="'+(rtl?'rtl':'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+E(d.title)+'</title>'
   +'<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Rubik:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><style>'+css+'</style>'
   +'<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script></head><body'+(d.present?' class="present"':'')+'>'
   +'<main class="wrap"><section class="hero" id="top"><div class="bz main rv"><div class="core"><div class="hd">'+pill+'</div><h1>'+E(d.title)+'</h1>'+(d.note?'<p class="sub">'+E(d.note)+'</p>':'')
   +'<div class="d3"><div id="v3" role="img" aria-label="3D"></div><div class="wh"><span class="tag">'+E(T.d3)+' · LIVE</span><span class="zl">'+E(T.d3h)+'</span></div>'
   +'</div></div></div>'
   +ortho.map(function(v,i){return win(v,i===2?'top3':'');}).join('')+'</section>'
   +(d.tb.length?'<div class="tb"><div class="tbin" role="toolbar" aria-label="'+E(T.leg)+'" title="'+E(T.hold)+'">'+chips+'</div></div>':'')+key
   /* project and date sit at the bottom, on the left */
   +'<footer>'+(rtl?'<span>'+E(T.made)+'</span><span class="eb">'+E(d.project)+' · '+E(d.date)+'</span>':'<span class="eb">'+E(d.project)+' · '+E(d.date)+'</span><span>'+E(T.made)+'</span>')+'</footer></main>'
   +'<div id="tip" aria-hidden="true"><div class="bz"><div class="core"><span id="tipT"></span><canvas id="tipC" width="560" height="480"></canvas></div></div></div>'
   +'<script type="application/json" id="hxd">'+JSON.stringify({views:d.views,geo:d.geo,a0:d.a0,mm:d.mm}).replace(/</g,'\\u003c')+'<\/script><script>'+spinRing.toString()+';'+seeMesh.toString()+';'+cableCurve.toString()+';'+cableBuild.toString()+';'+hx3d.toString()+';('+hxViewer.toString()+')();<\/script></body></html>';}
/* live preview of the page inside the export window (the real page in a scaled frame) */
function hxPrevSched(){clearTimeout(PR.hxT);var bz=$('#prHxBusy');if(bz)bz.hidden=false;PR.hxT=setTimeout(function(){try{var f=$('#prHx'),w=$('#prHxWrap'),W=Math.min(760,Math.max(420,window.innerWidth*0.96-420)),k=W/1440;w.style.width=W+'px';w.style.height=Math.round(900*k)+'px';f.style.transform='scale('+k+')';f.srcdoc=hxPage(hxData());}catch(e){console.error('html preview',e);}if(bz)bz.hidden=true;},450);}
function hxExport(){try{var d=hxData(),str=hxPage(d);saveFile(safeName(d.title)+'.html',new Blob([str],{type:'text/html'}),false);}catch(e){console.error('html export',e);toast('HTML ✕');}}
/* 3D data for the exported page: geometry once per part (simplified by vertex clustering, stored as 16-bit), then each placed copy */
function hxB64(arr){var u=new Uint8Array(arr.buffer,arr.byteOffset,arr.byteLength),s='',n=0x8000;for(var i=0;i<u.length;i+=n)s+=String.fromCharCode.apply(null,u.subarray(i,i+n));return btoa(s);}
function hxSimplify(P,I,maxTri){var nt=(I?I.length:P.length/3)/3,lo=[1e30,1e30,1e30],hi=[-1e30,-1e30,-1e30],i,a;
  for(i=0;i<P.length;i+=3)for(a=0;a<3;a++){lo[a]=Math.min(lo[a],P[i+a]);hi[a]=Math.max(hi[a],P[i+a]);}
  var ext=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2],1e-6),R=nt>maxTri?Math.max(24,Math.round(Math.sqrt(maxTri)*1.2)):4096,out;
  for(var pass=0;pass<6;pass++){var map=new Map(),vs=[],cnt=[],idx=[],cs=ext/R,vid=function(k){var x=P[k*3],y=P[k*3+1],z=P[k*3+2],key=Math.floor((x-lo[0])/cs)+Math.floor((y-lo[1])/cs)*(R+1)+Math.floor((z-lo[2])/cs)*(R+1)*(R+1),v=map.get(key);
      if(v===undefined){v=cnt.length;map.set(key,v);vs.push(x,y,z);cnt.push(1);}else{vs[v*3]+=x;vs[v*3+1]+=y;vs[v*3+2]+=z;cnt[v]++;}return v;};
    for(var t=0;t<nt;t++){var A=vid(I?I[t*3]:t*3),B=vid(I?I[t*3+1]:t*3+1),C=vid(I?I[t*3+2]:t*3+2);if(A!==B&&B!==C&&A!==C)idx.push(A,B,C);}
    out={vs:vs,cnt:cnt,idx:idx};if(idx.length/3<=maxTri||nt<=maxTri)break;R=Math.max(16,Math.round(R*0.7));}
  var n=out.cnt.length,q=new Uint16Array(n*3);for(i=0;i<n;i++)for(a=0;a<3;a++){var v=out.vs[i*3+a]/out.cnt[i];q[i*3+a]=Math.round((v-lo[a])/Math.max(hi[a]-lo[a],1e-6)*65535);}
  var ix=n<65536?new Uint16Array(out.idx):new Uint32Array(out.idx);return {q:hxB64(q),i:hxB64(ix),i32:n>=65536?1:0,lo:lo,hi:hi,n:out.idx.length/3};}
function hxGeo(){var pr=prState(),nf=pr.frame===false,geos={},inst=[],fid=framePartId(),b=skBox(),MAXT=60000,off=pr.off;
  var ixOf={};INST.forEach(function(i){var it=skItem(i.iid);if(!it||i.part.id===fid||off[i.part.id])return;var p=i.part,G=skGeo(p),key=p.id+'|'+SK.mode;ixOf[i.iid]=inst.length;
    if(!geos[key]){var g=G.g,pa=g.getAttribute('position').array;geos[key]=hxSimplify(pa,g.index?g.index.array:null,MAXT);}
    inst.push({g:key,p:it.p.slice(),q:(it.q||[0,0,0,1]).slice(),c:skColor(p),pid:p.id,name:p.name,cat:p.cat||'—',sp:(function(sp){return sp?Object.assign({},sp,{see:pr.spinSee!==false}):null;})(spinSpec(p,SK.mode==='detail'&&p.mesh&&geo[p.mesh.id]?G.g:null))});});
  var frame=null;if(shell.n&&!nf)frame=hxSimplify(shell.T,null,120000);
  /* connections as cables: their points where the sketch has the parts, the copies they join (to follow an explode), colours and strand size */
  var cab=[],R0=Math.max(0.6,(b.isEmpty()?500:b.getSize(new THREE.Vector3()).length())*0.0009),r1=function(v){return Math.round(v*10)/10;};
  (checks.links||[]).forEach(function(l){if(l.missing||!l.a||!l.pt||(l.rl.k||'data')==='mech')return;var I1=INST_BY[l.from],I2=l.to?INST_BY[l.to]:null;if(!I1||!skItem(l.from)||(l.to&&!skItem(l.to)))return;if(off[I1.part.id]||(I2&&off[I2.part.id]))return;
    var pts=(l.path||[l.a,l.pt]).map(function(x){return new THREE.Vector3(x[0],x[1],x[2]);});pts[0]=toSketch(pts[0],l.from);pts[pts.length-1]=toSketch(pts[pts.length-1],l.to);var S=cableSpec(l.rl,true,R0);
    cab.push({p:[].concat.apply([],pts.map(function(v){return [r1(v.x),r1(v.y),r1(v.z)];})),c:S.cols,r:+S.rs.toFixed(2),t:S.two?1:0,a:ixOf[l.from]!==undefined?ixOf[l.from]:-1,b:l.to&&ixOf[l.to]!==undefined?ixOf[l.to]:-1});});
  return {geos:geos,inst:inst,frame:frame,cables:cab,box:[b.min.x,b.min.y,b.min.z,b.max.x,b.max.y,b.max.z]};}
window.__studio={mz:function(){return MZ;},mzScreen:function(x,y,z){var v=new THREE.Vector3(x,y,z).project(MZ.cam),r=$('#mzCanvas').getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height];},prA3:function(k){return prA3(k).toDataURL("image/png");},openPart:function(p){openPart(p);},showPage:function(g){showPage(g);},stepText:function(o,src){if(src){PR.src=src;PR.useWork=src==='work';}return stepText(o);},hxGeo:function(){return hxGeo();},hxHtml:function(){return hxPage(hxData());},sk:SK,skRender:skRender,screenOf:function(iid){var it=P.work.items[iid];_v.set(it.p[0],RT[iid].max[1],it.p[2]).project(camera);var r=canvas.getBoundingClientRect();return [r.left+(_v.x+1)/2*r.width,r.top+(1-_v.y)/2*r.height];},get P(){return P;},get checks(){return checks;},select:select,syncAll:syncAll,parseRules:parseRules,rulesText:rulesText,commit:commit,autoArrange:autoArrange,rowsToParts:rowsToParts,pointState:pointState,inject:function(pj,gid,pk){geo[gid]=unpackGeo(pk);projects.push(pj);openProject(pj.id);refreshUI();}};
start();
})();
