import styles from "./Article.module.css";
import {
  ExternalLink,
  Footnote,
  FootnoteRef,
  Picture,
  imagesIn,
} from "./parts";

// Content of the guide "ტრავმის ბუნება"
// (საგანგებო სიტუაციების მართვის სამსახური, 2026).

const image = imagesIn("trauma");

// The icons are decorative: each sits next to the text it illustrates.
const icon = (file, width, height) => image(`icons/${file}`, width, height, "");

const everydayEvents = [
  "ავტოსაგზაო შემთხვევები",
  "ხანძრები და ნანგრევებში მოყოლილი ადამიანები",
  "სტიქიური უბედურებები",
  "სხვისი სიკვდილის ან ტანჯვის ყურება",
];

const otherEvents = [
  "საყვარელი ადამიანის სიკვდილი;",
  "ფიზიკური ან სექსუალური ძალადობა;",
  "გატაცება და მძევლად აყვანა;",
  "სიცოცხლისთვის საშიში დაავადების დიაგნოსტირება;",
  "ომი, ტერორისტული თავდასხმები და ა.შ.",
];

const traumaTypes = [
  {
    name: "აქტიური (მწვავე)",
    text: "ტრავმა, რომელიც ვითარდება ერთჯერადი სტრესული ან საშიში მოვლენის შედეგად (მაგალითად, ერთი კონკრეტული ავტოსაგზაო შემთხვევა ან ხანძარი);",
  },
  {
    name: "ქრონიკული ტრავმა",
    text: "წარმოიქმნება მაშინ, როცა ადამიანს მრავალჯერ და ხანგრძლივად უწევს ძლიერი სტრესული გამოცდილებების გადატანა (მაგალითად, სისტემურად გარდაცვლილი ადამიანების ხილვა);",
  },
  {
    name: "კომპლექსური ტრავმა",
    text: "გულისხმობს სხვადასხვა ტიპის ტრავმული გამოცდილების ერთობლიობას (მაგალითად, სისტემურად გარდაცვლილი ადამიანების ხილვა და ბავშვობისდროინდელი გადაუმუშავებელი ტრავმები).",
  },
];

const emotionalSymptoms = [
  {
    icon: icon("nightmares.svg", 26, 38),
    text: "მომხდარის გამეორება სიზმრებში",
  },
  {
    icon: icon("recall-difficulty.svg", 32, 38),
    text: "სტრესული მოვლენის გახსენებასთან დაკავშირებული სირთულეები",
  },
  {
    icon: icon("constant-fear.svg", 38, 35),
    text: "მუდმივი შიში, რომ ტრავმული მოვლენა განმეორდება",
  },
  {
    icon: icon("social-isolation.svg", 38, 38),
    text: "სოციალური იზოლაცია",
  },
  {
    icon: icon("avoidance.svg", 38, 38),
    text: "მოვლენებისთვის თავის არიდება, რომლებიც სტრესული გამოცდილების გახსენებას იწვევს",
  },
  {
    icon: icon("mood-changes.svg", 38, 38),
    text: "გუნება-განწყობილების ცვლილებები",
  },
  {
    icon: icon("irritability.svg", 35, 38),
    text: "გაღიზიანებადობა და აგრესიულობა",
  },
  {
    icon: icon("shame-guilt.svg", 28, 38),
    text: "შიშის, სირცხვილისა და დანაშაულის გრძნობა",
  },
  {
    icon: icon("disappointment.svg", 28, 38),
    text: "იმედგაცრუება",
  },
  {
    icon: icon("loss-of-interest.svg", 29, 38),
    text: "ინტერესის დაკარგვა იმის მიმართ, რაც ადრე სიამოვნებას ანიჭებდა",
  },
  {
    icon: icon("emotional-numbness.svg", 36, 38),
    text: "ემოციების განცდის უუნარობა („ემოციური სიჩლუნგე“)",
  },
  {
    icon: icon("thoughts.svg", 36, 37),
    text: "სუიციდური აზრები",
  },
  {
    icon: icon("alcohol-drugs.svg", 30, 38),
    text: "ალკოჰოლის ჭარბი მიღება და ნარკოტიკული საშუალებების გამოყენება",
  },
];

const physicalSymptoms = [
  "თავის ტკივილი",
  "კუჭ-ნაწლავის სისტემის პრობლემები",
  "აჩქარებული გულისცემა",
  "დაღლილობის შეგრძნება",
  "ოფლიანობა",
  "ძილის პრობლემები (მაგალითად, წყვეტილი ძილი ან ჩაძინების სირთულე)",
  "შეკრთომის გაძლიერებული რეაქცია (განსაკუთრებით ხმასა და მოძრაობაზე)",
  "უკვე არსებული დაავადების გამწვავება",
];

// The labels drawn on the brain-structures figure.
const brainStructures = [
  {
    name: "პრეფრონტალური ქერქი",
    text: "პასუხისმგებელია აზროვნებაზე, დაგეგმვაზე, მსჯელობაზე, ქცევების რეგულაციასა და თვითკონტროლზე",
  },
  {
    name: "ამიგდალა",
    text: "მონაწილეობას იღებს ემოციების დასწავლაში და საფრთხის დროს ააქტიურებს შიშის ემოციას",
  },
  {
    name: "ჰიპოკამპუსი",
    text: "მჭიდროდ თანამშრომლობს ამიგდალასთან (შიშის ცენტრთან). დასწავლის უნარსა და ხანგრძლივი მეხსიერების ჩამოყალიბებაზე აგებს პასუხს",
  },
];

const recommendations = [
  {
    title: "მიეცით საკუთარ თავს დრო და სივრცე",
    text: "იმისთვის, რომ გააცნობიეროთ თუ რა გადაგხდათ. ეს აუცილებელია, რათა თავის ტვინმა ტრავმული მოვლენის არათანმიმდევრული მოგონებები დაალაგოს და მომხდარის წარსულში გადატანა შეძლოს.",
  },
  {
    title: "შეეცადეთ, არ იყოთ თვითკრიტიკულები",
    text: "ეს ორგანიზმისთვის დამატებითი სტრესია. იმის გააზრება, რომ თქვენი რეაქცია „მოსალოდნელი (ბუნებრივი) პასუხია არანორმალურ მოვლენაზე“ აჩქარებს განკურნებას.",
  },
  {
    title: "დაამყარეთ ურთიერთობები",
    text: "ტრავმული გამოცდილება ადამიანს უჩენს განცდას, რომ სამყარო სახიფათოა, ხოლო სხვა ადამიანებს მისი არ ესმით. სხვებთან ურთიერთობა ტრავმაზე საუბარს არ გულისხმობს. სხვა ადამიანებთან კავშირი ტვინისთვის უსაფრთხოების მთავარი სიგნალია და გეხმარებათ იმის გააზრებაში, რომ მარტო არ ხართ.",
  },
  {
    title: "შეეცადეთ, თავიდან აირიდოთ ალკოჰოლისა და ნარკოტიკების მოხმარება",
    text: "ეს მეთოდი პრობლემის დროებითი გადაწყვეტაა. მან შეიძლება სერიოზული პრობლემები შეგიქმნათ თქვენ და თქვენს გარშემომყოფებს, დაამძიმოს თქვენი სიმპტომები და შეანელოს გამოჯანმრთელების პროცესი.",
  },
  {
    title: "იზრუნეთ თქვენს ჯანმრთელობაზე",
    text: "ივარჯიშეთ, თუნდაც იარეთ ფეხით და ისეირნეთ. ეს არის ბუნებრივი გზა ნერვული სისტემის დასამშვიდებლად.",
  },
  {
    title: "მოიწესრიგეთ ძილის რეჟიმი",
    text: "თქვენი სამსახურის სპეციფიკიდან გამომდინარე, შეძლებისდაგვარად მოიწესრიგეთ ძილის რეჟიმი. ძილის დროს თქვენი გონება აქტიურად ამუშავებს მიღებულ ინფორმაციას და ახარისხებს მას, ხოლო თუ ის დარღვეულია, ტრავმული მოგონებები წარსულში გადასვლის ნაცვლად რჩება „აქტიურ“ რეჟიმში, რაც იწვევს კოშმარებსა და დაძაბულობას.",
  },
  {
    title: "მიმართეთ სპეციალისტს",
    text: "იმ შემთხვევაში, თუ აღმოაჩენთ რომ დიდი ხნის განმავლობაში ვერ ახერხებთ ტრავმულ გამოცდილებასთან გამკლავებას, შესაძლოა მიმართოთ საგანგებო სიტუაციების მართვის სამსახურის ფსიქოლოგებს.",
    wide: true,
  },
];

export default function Trauma() {
  return (
    <article className={styles.article}>
      {/* Cover */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.hero}>
            <figure>
              <Picture
                eager
                className={styles.photo}
                image={image(
                  "cover.jpg",
                  752,
                  1062,
                  "მეხანძრე-მაშველები მუშაობენ სქელ კვამლში"
                )}
              />
            </figure>

            <div>
              <div className={styles.quote}>
                <p>
                  „ტრავმა ცხოვრების განუყოფელი ნაწილია, თუმცა ეს არ ნიშნავს,
                  რომ სამუდამო განაჩენია“
                </p>
                <cite>/პიტერ ლევინი/</cite>
              </div>

              <div className={styles.credits}>
                <p>
                  სახელმძღვანელო შემუშავებულია სახელმწიფო საქვეუწყებო
                  დაწესებულება - საგანგებო სიტუაციების მართვის სამსახურის მიერ
                </p>
                <p>
                  სახელმძღვანელოზე იმუშავეს საგანგებო სიტუაციების მართვის
                  სამსახურის ფსიქოლოგიური კაბინეტის ფსიქოლოგებმა
                </p>
                <p>
                  <strong>2026 წელი</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className={`${styles.section} ${styles.sectionTint}`}>
        <div className="container">
          <h2 className={styles.heading}>შესავალი</h2>

          <div className={styles.prose}>
            <p>
              ფსიქოლოგიური ტრავმა არის ისეთი გამოცდილება, რომელიც
              ადამიანისთვის სახიფათოა, იწვევს შიშის, უსუსურობისა და სიტუაციის
              უკონტროლობის განცდებს. მოვლენები, რომელიც შეიძლება
              მატრავმირებლად ჩაითვალოს არის ავარია, საყვარელი ადამიანის უეცარი
              სიკვდილი, ომი, ფიზიკური ან სექსუალური ძალადობა, სტიქიური
              მოვლენები (მაგალითად, მიწისძვრა, მეწყერი) და ა.შ.
            </p>
            <p>
              ტრავმა იწყება იმით, რომ ის არღვევს ჩვენს შინაგან წონასწორობას,
              გვიცვლის შეხედულებებს სამყაროსა და საკუთარ თავზე. ასევე, ანგრევს
              იმ რწმენებს, რომლებიც გვეხმარებიან გარემოში თავი სტაბილურად და
              უსაფრთხოდ ვიგრძნოთ. ამ დროს ჩვენი ნერვული სისტემა გადადის
              გადარჩენის რეჟიმში, აქტიურდება ტვინის ის სტრუქტურები, რომლებიც
              პასუხისმგებელია საფრთხის აღმოჩენაზე.
            </p>
            <p>
              ტრავმა მნიშვნელოვნად არის დაკავშირებული იმ რეალობასთან,
              რომელშიც მეხანძრე-მაშველებს ყოველდღიურად უწევთ მუშაობა.
              განსაკუთრებით, მაშინ როცა ისინი ცდილობენ კრიზისულ სიტუაციებში
              დაზარალებულებს დაეხმარონ, თავად განიცდიან მძაფრ ემოციებს და
              სხვადასხვა ფორმით რეაგირებენ ტრავმულ მოვლენებზე.
            </p>
            <p>
              ამასთანავე, მეხანძრე-მაშველები შეიძლება უშუალოდ არ ყოფილან
              ტრავმული მოვლენის მონაწილეები (მაგალითად, არ უნახავთ
              გარდაცვლილი ადამიანი), თუმცა კოლეგის მიერ მოყოლილი ისტორია,
              რომელსაც ისინი ისმენენ შესაძლებელია გახდეს ტრავმის სიმპტომების
              განვითარების წინაპირობა.
            </p>
          </div>
        </div>
      </section>

      {/* What psychological trauma is, and its types */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.block}>
            <h2 className={styles.heading}>რა არის ფსიქოლოგიური ტრავმა?</h2>

            <div className={styles.prose}>
              <p>
                ტერმინი „ტრავმა“ თავდაპირველად, მხოლოდ ფიზიკურ დაზიანებას,
                ჭრილობას ნიშნავდა. მე-19 საუკუნის ბოლოდან მისი გაგება უფრო
                გაღრმავდა და ფსიქოლოგიური მნიშვნელობაც დაემატა. თანამედროვე
                მიდგომის მიხედვით ფსიქოლოგიური ტრავმა არ განიხილება, როგორც
                დაავადება; პირიქით, ეს არის ჩვენი ფსიქიკის მოსალოდნელი
                (ბუნებრივი) რეაქცია არანორმალურ მოვლენაზე.
              </p>
              <p>
                გამომდინარე აქედან, გასაკვირი არ არის, რომ უმეტესობა ჩვენგანს
                ცხოვრებაში ერთხელ მაინც გადაუტანია ტრავმული ამბავი. ის
                შეიძლება ნებისმიერ ასაკში შეგვემთხვეს და ნებისმიერ დროს
                იჩინოს თავი, მათ შორის მომხდარიდან დიდი ხნის გასვლის შემდეგ.
              </p>
              <p>
                სწორედ ამგვარ მძიმე გამოცდილებებს მიეკუთვნება ის ტრავმული
                მოვლენები, რომლებიც მეხანძრე-მაშველების ყოველდღიურობის
                განუყოფელი ნაწილია:
              </p>

              <ul className={styles.tiles}>
                {everydayEvents.map((event) => (
                  <li key={event}>{event}</li>
                ))}
              </ul>

              <div className={styles.note}>
                <p>
                  <strong>
                    გარდა ამისა, მატრავმირებელ მოვლენებად შეიძლება ჩაითვალოს:
                  </strong>
                </p>
                <ul className={styles.list}>
                  {otherEvents.map((event) => (
                    <li key={event}>{event}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <h3 className={styles.subheading}>გამოყოფენ სამი ტიპის ტრავმას:</h3>

            <div className={styles.prose}>
              <ol className={styles.steps}>
                {traumaTypes.map((type) => (
                  <li key={type.name}>
                    <p>
                      <strong>{type.name}</strong> {type.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Expected symptoms */}
      <section className={`${styles.section} ${styles.sectionTint}`}>
        <div className="container">
          <h2 className={styles.heading}>ტრავმის მოსალოდნელი სიმპტომები</h2>

          <div className={styles.block}>
            <h3 className={styles.subheading}>
              ფსიქოემოციური და ქცევითი სიმპტომები:
            </h3>
            <ul className={styles.iconGrid}>
              {emotionalSymptoms.map((symptom) => (
                <li key={symptom.text}>
                  <Picture image={symptom.icon} />
                  <span>{symptom.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.block}>
            <h3 className={styles.subheading}>ფიზიკური სიმპტომები:</h3>
            <ul className={styles.tiles}>
              {physicalSymptoms.map((symptom) => (
                <li key={symptom}>{symptom}</li>
              ))}
            </ul>
          </div>

          <div className={`${styles.prose} ${styles.gapTop}`}>
            <p>
              ამასთან, ტრავმული გამოცდილება გავლენას ახდენს მეხანძრე-მაშველის
              კოგნიტურ უნარებზეც; კერძოდ, მეხსიერების, ყურადღების,
              კონცენტრაციის სირთულეებზე, გადაწყვეტილების მიღებისა და დაგეგმვის
              უნარებზე.
            </p>
          </div>
        </div>
      </section>

      {/* What happens to the nervous system */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.heading}>
            რა ემართება ჩვენს ნერვულ სისტემას ტრავმის დროს?
          </h2>

          <div className={styles.prose}>
            <p>
              ტრავმული მოვლენა იწვევს სტრესის ჰორმონების, კერძოდ კორტიზოლისა
              და ადრენალინის გამოყოფას. საფრთხის აღქმიდან რამდენიმე წამში
              თავის ტვინში აქტიურდება ე.წ. „შიშის ცენტრი“ (ამიგდალა). ამ დროს
              ადამიანი თავს უსაფრთხოდ არ გრძნობს და უძლურია - ჩქარდება
              გულისცემა, გახშირებულია სუნთქვა, დაძაბულია კუნთები,
              გაფართოებულია თვალის გუგები და სხეული ემზადება საფრთხეზე
              რეაგირებისთვის. შედეგად, ჩვენი თავის ტვინის რაციონალური ნაწილი
              (პასუხისმგებელია აზროვნებასა და ქცევების რეგულაციაზე) ნაკლებად
              აქტიურია.
            </p>
            <p>
              მაგალითად, წარმოიდგინეთ მეხანძრე-მაშველი, რომელიც კვამლით სავსე
              ბნელ შენობაში შევიდა და გართულებული მხედველობის პირობებში,
              დამწვარი ადამიანის მსგავსი სილუეტი დაინახა. მან ეს ინფორმაცია
              შეგრძნებათა ორგანოდან
              <FootnoteRef n={1} /> (ამ შემთხვევაში თვალებიდან) მიიღო და
              გადასცა ამიგდალას (ემოციურ ტვინს), რომელმაც სწრაფად გასცა
              მყისიერი განკარგულება: „ეს დამწვარი გვამია! სასწრაფოდ
              გამოასვენე!“ მხოლოდ ამის შემდეგ მიაღწია ინფორმაციამ „მოაზროვნე“
              ტვინამდე და ჰიპოკამპუსამდე (ჩვენს მეხსიერებამდე), რომლებმაც
              დაიწყეს მიღებული „კადრის“ დეტალური შესწავლა: „ჰმ, ეს რა არის?
              ადამიანი? არა, ბავშვი? მოიცათ, ეს ხომ უბრალოდ სათამაშოა...“
              მაგრამ უკვე გვიანია. ამიგდალამ უკვე ბრძანა „სასწრაფოდ
              იმოქმედეო“ უფრო ადრე სანამ „მოაზროვნე და მახსოვარმა“ ტვინმა
              გააცნობიერა, რომ ობიექტი უბრალოდ სათამაშოა და მეტი არაფერი.
            </p>
          </div>

          <figure
            className={`${styles.wideFigure} ${styles.gapTop}`}
            style={{ maxWidth: 825 }}
          >
            <Picture
              image={image(
                "brain-structures.jpg",
                825,
                465,
                `სურათი N1. თავის ტვინის სტრუქტურები: ${brainStructures
                  .map((structure) => structure.name)
                  .join("; ")}`
              )}
            />
          </figure>
          <ul
            className={`${styles.bullets} ${styles.defs} ${styles.mobileOnly}`}
            aria-hidden="true"
          >
            {brainStructures.map((structure) => (
              <li key={structure.name}>
                <strong>{structure.name}</strong>
                {structure.text}
              </li>
            ))}
          </ul>

          <div className={`${styles.prose} ${styles.gapTop}`}>
            <p>
              აღნიშნული ცვლილებების ფონზე, ყველაზე დიდ სირთულეს ფილტრაციის
              სისტემის მწყობრიდან გამოსვლა წარმოადგენს. მაგალითად, როდესაც
              თქვენ ამ ტექსტს კითხულობთ, შეიძლება უკანა ფონზე გესმოდეთ
              კოლეგების ხმამაღალი საუბარი ეზოში. თუ თქვენ არ გეფანტებათ
              ყურადღება და აგრძელებთ კითხვას, ამაში ეს ფილტრაციის სისტემა
              გეხმარებათ, რომელიც მნიშვნელოვან ინფორმაციას ფილტრავს და უკანა
              ფონზე გადააქვს ნაკლებად მნიშვნელოვანი. ტრავმირებულ ტვინს კი ეს
              არ შეუძლია.
            </p>
            <p>
              გარდა ამისა, ადამიანებს უჭირთ ტრავმასთან დაკავშირებული
              დეტალების, ქრონოლოგიური თანმიმდევრულობით გახსენება, რაც
              გამოწვეულია ტვინში ემოციური (ლიმბური) სისტემის გააქტიურებით და
              ჰიპოკამპის
              <FootnoteRef n={2} /> ფუნქციის დროებითი დათრგუნვით.
            </p>
            <p>
              საყურადღებოა, რომ ტრავმაზე რეაქცია შეიძლება განსხვავებული იყოს,
              ამიტომ არ არსებობს „სწორი“ ან „არასწორი“ გზა, თუ როგორ უნდა
              უპასუხოს ჩვენმა ნერვულმა სისტემამ ამა თუ იმ ტრავმულ მოვლენას.
            </p>

            <ol className={styles.footnotes}>
              <Footnote n={1}>
                გარე სამყაროდან ინფორმაციას ჩვენი შეგრძნებების - მხედველობის,
                სმენის, ყნოსვის, გემოს და შეხების მეშვეობით ვიღებთ.
              </Footnote>
              <Footnote n={2}>
                ჰიპოკამპი უმნიშვნელოვანეს როლს ასრულებს მოგონებების
                ფორმირებასა და მათ აღდგენაში.
              </Footnote>
            </ol>
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className={`${styles.section} ${styles.sectionTint}`}>
        <div className="container">
          <h2 className={styles.heading}>
            რეკომენდაციები ტრავმირებული ადამიანებისთვის
          </h2>

          <ul className={styles.recs}>
            {recommendations.map((item) => (
              <li
                className={`${styles.card} ${item.wide ? styles.recWide : ""}`}
                key={item.title}
              >
                <h3 className={styles.factorTitle}>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* References */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.heading}>გამოყენებული ლიტერატურა</h2>
          <ul className={styles.refs}>
            <li>
              ბებერაშვილი, ზ., ჯავახიშვილი, ჯ. &amp; ტაბაღუა, ს.{" "}
              <em>ტრავმა, მისი ბუნება და განკურნების გზები.</em> თბილისი:
              გლობალური ინიციატივა ფსიქიატრიაში, 2021;
            </li>
            <li>
              გელდერი მაიკლ, ჰარისონი ჰოლ, ქოუენი ფილიპ.{" "}
              <em>ოქსფორდის მოკლე სახელმძღვანელო ფსიქიატრიაში.</em> თავი 17,
              2006. ხელმისაწვდომია:{" "}
              <ExternalLink href="https://elearning.tsu.ge/mod/url/view.php?id=134228" />
              ;
            </li>
            <li>
              ზიმბარდო, ფ., &amp; გერიგი, რ. (2010).{" "}
              <em>ფსიქოლოგია და ცხოვრება.</em> თბილისი: თბილისის
              უნივერსიტეტის გამომცემლობა, 2010;
            </li>
            <li>
              სარჯველაძე, ნ., ბებერაშვილი, ზ. &amp; ჯავახიშვილი, დ. ტრავმა და
              ფსიქოლოგიური დახმარება. თბილისი: ადამიანის რესურსების
              განვითარების ფონდი, 2008;
            </li>
            <li>
              წამების მსხვერპლთა ფსიქოსოციალური და სამედიცინო რეაბილიტაციის
              ცენტრი (GCRT).{" "}
              <em>
                ფსიქოლოგიური ტრავმა და მასთან დაკავშირებული ფსიქიკური
                ჯანმრთელობის პრობლემები
              </em>
              , 2015;
            </li>
            <li>
              Cafasso, J. <em>Traumatic events.</em> Healthline, April 14,
              2023. Retrieved from{" "}
              <ExternalLink href="https://www.healthline.com/health/traumatic-events?utm_source" />{" "}
              [Last seen 13.02.2026];
            </li>
            <li>
              Gilmore, A. Kara. <em>Definition of trauma.</em> Mountain
              Creative Arts Counseling. 2021. Retrieved from{" "}
              <ExternalLink href="https://www.mountaincreativearts.com/definition-of-trauma/" />{" "}
              [Last seen 13.02.2026];
            </li>
            <li>
              HelpGuide.org.{" "}
              <em>Coping with Emotional and Psychological Trauma.</em> February
              18, 2026. Retrieved from{" "}
              <ExternalLink href="https://www.helpguide.org/mental-health/ptsd-trauma/coping-with-emotional-and-psychological-trauma" />{" "}
              [Last seen 24.02.2026].
            </li>
            <li>
              Leonard, J.{" "}
              <em>What is trauma? What to know. Medical News Today</em>,
              February 12, 2025. Retrieved from{" "}
              <ExternalLink href="https://www.medicalnewstoday.com/articles/trauma" />{" "}
              [Last seen 13.02.2026];
            </li>
            <li>
              Oliveira, et al.{" "}
              <em>
                Mental Health and Post-traumatic Stress Disorder in
                Firefighters: An Integrated Analysis From an Action Research
                Study.
              </em>{" "}
              Frontiers in Psychology. October 27, 2023.{" "}
              <ExternalLink href="https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1259388/full" />{" "}
              [Last seen 20.02.2026];
            </li>
            <li>
              PESI.{" "}
              <em>
                2-Day: Trauma Conference: The Body Keeps the Score-Trauma
                Healing Through the Senses with Bessel van.
              </em>{" "}
              Retrieved from{" "}
              <ExternalLink href="https://www.pesi.com/item/2day-trauma-conference-body-scoretrauma-healing-senses-bessel-van-der-kolk-md-125494?srsltid=AfmBOoq2pjC17KPdVCjFqWZPdSgn6w6u_WpeDxxCbPcfm136xWEUMHfO" />
            </li>
            <li>
              Psychology Today. <em>Trauma.</em> Retrieved from{" "}
              <ExternalLink href="https://www.psychologytoday.com/us/basics/trauma#the-effects-of-trauma" />{" "}
              [Last seen 24.02.2026];
            </li>
            <li>
              Psychology Today. <em>The Neurobiology of Trauma.</em> October
              27, 2025. Retrieved from{" "}
              <ExternalLink href="https://www.psychologytoday.com/us/blog/threshold/202510/the-neurobiology-of-trauma" />{" "}
              [Last seen 24.02.2026];
            </li>
            <li>
              Rousseau, D. <em>The Effect of Trauma on the Brain.</em> December
              13, 2023. Retrieved from{" "}
              <ExternalLink href="https://sites.bu.edu/daniellerousseau/2023/12/13/the-effect-of-trauma-on-the-brain/" />{" "}
              [Last seen 04.03.2026];
            </li>
            <li>
              Sharma, S.{" "}
              <em>
                Can trauma affect your Long-Term Cognitive function? Here’s
                what the expert says.
              </em>{" "}
              OnlyMyHealth. December 11, 2024. Retrieved from{" "}
              <ExternalLink href="https://www.onlymyhealth.com/how-can-trauma-affect-long-term-cognitive-function-and-role-of-therapy-and-rehabilitation-12977821532" />{" "}
              [Last seen 11.02.2026];
            </li>
            <li>
              The Sexual Trauma &amp; Abuse Care Center.{" "}
              <em>Neurobiology of Trauma.</em> Retrieved from{" "}
              <ExternalLink href="https://stacarecenter.org/wp-content/uploads/2015/09/The-Care-Center-Neurobiology-of-Trauma-Nov-2016.pdf" />{" "}
              [Last seen 13.02.2026];
            </li>
            <li>
              University of Northern Colorado. <em>Neurobiology of trauma.</em>{" "}
              Retrieved from{" "}
              <ExternalLink href="https://www.unco.edu/assault-survivors-advocacy-program/learn_more/neurobiology_of_trauma.aspx" />{" "}
              [Last seen 10.02.2026];
            </li>
            <li>
              Van Der Kolk. <em>Trauma and memory.</em> Wiley Online Library,
              January 4, 2002.{" "}
              <ExternalLink href="https://onlinelibrary.wiley.com/doi/full/10.1046/j.1440-1819.1998.0520s5S97.x" />{" "}
              [Last seen 10.02.2026].
            </li>
          </ul>
        </div>
      </section>
    </article>
  );
}
