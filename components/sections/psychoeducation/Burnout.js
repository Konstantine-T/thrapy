import styles from "./Article.module.css";
import {
  ExternalLink,
  Footnote,
  FootnoteRef,
  Picture,
  imagesIn,
} from "./parts";

// Content of the brochure "პროფესიული გადაწვა".

const image = imagesIn("burnout");

const problems = [
  {
    title: "ფიზიკური ჯანმრთელობის პრობლემები",
    text: "ეს პრობლემები შეიძლება იყოს ხანმოკლე ან ქრონიკული (ხანგრძლივი). ხანმოკლეა მაგალითად ინფექციები, რომლებიც სისტემატიურად უტევენ ჩვენს ორგანიზმს. ქრონიკულია მაგალითად გულ-სისხლძარღვთა დაავადებები, ძვლებისა და კუნთების ტკივილი, დიაბეტი, საკუთარი ჯანმრთელობის სწორად, ადეკვატურად შეფასების პრობლემები, ძილის პრობლემები, ნაადრევი დაბერება და ნაადრევი სიკვდილიანობა.",
  },
  {
    title: "კოგნიტური და ემოციური პრობლემები",
    text: "როგორიცაა მაგალითად ყურადღების კონცენტრაციის პრობლემა. გაძნელებული დამახსოვრება, გაძნელებული აზროვნება, გუნება-განწყობილების დარღვევა, (რაც გულისხმობს საყვარელი აქტივობების მიმართ ინტერესის დაკარგვას, ხშირ მოწყენილობას, ენერგიის გამოცლას და სხვა.) შფოთვითი სიმპტომები (როგორიცაა: მოუსვენრობა, აკვიატებული ფიქრები, კუნთების დაჭიმულობა, სუნთქვის გართულება, შიში, ძილის პრობლემები...) და ა.შ.",
  },
  {
    title: "შრომითი პრობლემები და პრობლემები დამსაქმებელ ორგანიზაციასთან",
    text: "პროფესიული გადაწვა უარყოფით გავლენას ახდენს შრომით შესაძლებლობებზე, რაც მოიცავს: სამუშაოს შესრულებისათვის საჭირო უნარების დაქვეითებას, ავადმყოფობის მიზეზით სამსახურის გაცდენას, სამსახურის დატოვების (განცხადების დაწერის) გადაწყვეტილებას, პენსიაზე ნაადრევად გასვლას, ნაკლებად პროდუქტიულობას, ორგანიზაციაში საკუთარი როლისა და უფლება-მოვალეობების გათავისებისა და შესაბამისად მოქმედების სირთულეებს, ორგანიზაციის ფორმალურ და არაფორმალურ წესებთან მორგების სირთულეს, სამუშაო პროცესში ნაკლებ ჩართულობას და მომხმარებლების მხრიდან უკმაყოფილების ზრდას.",
  },
];

const signs = [
  "გადაღლილობა და გამოფიტვა",
  "ვეღარ ვმუშაობთ ისე კარგად როგორც უწინ. ჩვენი შრომა ნაკლებად ნაყოფიერია.",
  "ნეგატიური ან/და ცინიკური ფიქრები სამსახურზე",
  "სამსახურში ყოფნის დროს მომატებული წუხილი, შფოთვა, ფრუსტრაცია, გაღიზიანებადობა",
  "სამუშაოს შესრულების ხარისხი საგრძნობლად შემცირებულია",
  "რწმენის დაკარგვა, რომ შევძლებთ მივაღწიოთ სასურველ მიზნებს",
  "სამსახურთან დაკავშირებული პროცესებისაგან თავის არიდების მცდელობა",
  "სამუშაოს მიმართ მოტივაციისა და ინტერესის დაკარგვა",
];

export default function Burnout() {
  return (
    <article className={styles.article}>
      {/* What professional burnout is */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.narrow}>
            <figure className={styles.cover}>
              <Picture
                eager
                image={image(
                  "cover.webp",
                  1024,
                  690,
                  "გადაღლილი თანამშრომელი თავზე ხელებს იჭერს ქაღალდების გროვებს შორის, გვერდით ადამიანი რუპორით უყვირის; ფონზე საათი და კალენდარი"
                )}
              />
            </figure>

            <div className={styles.note}>
              <p>
                <strong>პროფესიული გადაწვა</strong> არის სამსახურეობრივ
                სტრესზე ნეგატიური საპასუხო რეაქცია, რომელიც გრძელდება
                ხანგრძლივად და ადამიანს ართმევს ფიზიკურ, ფსიქიკურ და ემოციურ
                ენერგიას. ის გავლენას ახდენს სამსახურში ჩვენს
                ფუნქციონირებაზე, ურთიერთობებზე, ინტერესებზე, ჩვენს ყოველდღიურ
                ცხოვრებაზე. პროფესიული გადაწვა სხვადასხვა ადამიანთან შესაძლოა
                სხვადასხვანაირად გამოიხატებოდეს.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problems that burnout often causes */}
      <section className={`${styles.section} ${styles.sectionTint}`}>
        <div className="container">
          <p className={styles.lead}>
            პროფესიული გადაწვა ხშირად არის ისეთი პრობლემების მიზეზი,
            როგორიცაა:
          </p>

          <div className={styles.prose}>
            {problems.map((problem) => (
              <div
                className={`${styles.card} ${styles.textCard}`}
                key={problem.title}
              >
                <h3 className={styles.typeTitle}>{problem.title}</h3>
                <p>{problem.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signs of burnout */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.heading}>პროფესიული გადაწვის ნიშნები</h2>
          <p className={styles.intro}>
            პროფესიულ გადაწვას ახასიათებს გარკვეული ნიშნები
          </p>

          <div className={styles.prose}>
            <ul className={`${styles.bullets} ${styles.twoCol}`}>
              {signs.map((sign) => (
                <li key={sign}>{sign}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What causes burnout */}
      <section className={`${styles.section} ${styles.sectionTint}`}>
        <div className="container">
          <h2 className={styles.heading}>რა იწვევს პროფესიულ გადაწვას?</h2>
          <p className={styles.intro}>
            პროფესიულ გადაწვას, შესაძლოა ჰქონდეს სხვადასხვა მიზეზი.
            როგორიცაა:
          </p>

          <div className={styles.prose}>
            <div className={`${styles.card} ${styles.textCard}`}>
              <h3 className={styles.typeTitle}>როლური კონფლიქტი</h3>
              <p>
                რომელიც წარმოიშვება მაშინ, როდესაც დასაქმებულს უწევს ისეთი
                სამუშაოს შესრულება, რომელიც ეწინააღმდეგება მის პირად
                ღირებულებებსა და შეხედულებებს. ასევე იმ შემთხვევაში, როდესაც
                დასაქმებულს ორი ან მეტი ერთმანეთთან შეუთავსებელი საქმის
                გაკეთება ევალება. მაგალითად გამოძახებაზე გასულ
                მეხანძრე-მაშველებს განყოფილების უფროსი, რომელიც ამავე დროს
                პასუხისმგებელი პირია, ეუბნება, რომ ცეცხლმოკიდებულ შენობაში არ
                შევიდნენ, რადგან არის შენობის ჩამონგრევის საფრთხე. თუმცა
                ამავე დროს, უფრო მაღალი თანამდებობის პირი,
                მეხანძრე-მაშველებს აძლევს განკარგულებას, რომ სასწრაფოდ
                დაიწყონ ხანძრის ქრობის სამუშაო, განყოფილების უფროსი კი ისევ
                უმეორებს მათ, რომ შენობაში არც ერთი მეხანძრე-მაშველი არ
                შევიდეს. მსგავსი სიტუაცია ქმნის დაძაბულ მდგომარეობასა და
                გაურკვევლობას მეხანძრე-მაშველებისთვის და შესაძლოა გახდეს
                პროფესიული სტრესის განვითარების მიზეზი.
              </p>
            </div>

            <div className={`${styles.card} ${styles.textCard}`}>
              <h3 className={styles.typeTitle}>გაურკვეველი როლი</h3>
              <p>
                ეს ის შემთხვევაა, როდესაც დასაქმებულმა არ იცის კონკრეტულად რა
                ევალება მას. რის გაკეთებაზე არის პასუხისმგებელი და რა არ
                შედის მისი საქმიანობის სფეროში. როდესაც ადამიანი გარკვეულ
                თანამდებობას იკავებს, აუცილებელია ნათლად იყოს განსაზღვრული ის
                უფლება-მოვალეობები, რაც მას ექნება კონკრეტულ პოზიციაზე ყოფნის
                პერიოდში. ამ ინფორმაციის დანაკლისი მარტივად შეიძლება გახდეს
                სტრესის მიზეზი.
              </p>
            </div>

            <div className={`${styles.card} ${styles.textCard}`}>
              <h3 className={styles.typeTitle}>როლური გადატვირთვა</h3>
              <p>
                როდესაც ადამიანი მიიჩნევს, რომ მისი უნარები და
                შესაძლებლობები არ არის საკმარისი იმ საქმიანობისთვის რაც მას
                დაევალა. ან/და ფიქრობს, რომ სამუშაოს შესრულებას ვერ მოასწრებს
                სამუშაოსათვის განსაზღვრულ ვადაში. ეს მდგომარეობა მყარად არის
                კავშირში სტრესთან და ჯანმრთელობის გაუარესებასთან. ამასთან
                აღსანიშნავია, რომ როლური კონფლიქტი, გაურკვეველი როლი და
                როლური გადატვირთვა, დასაქმებულს ხელს უშლის მოერგოს
                ორგანიზაციულ კულტურას
                <FootnoteRef n={1} />.
              </p>
            </div>

            <div className={`${styles.card} ${styles.textCard}`}>
              <h3 className={styles.typeTitle}>ადამიანებზე პასუხისმგებლობა</h3>
              <p>
                მაგალითად გამოძახებაზე გასული მეხანძრე-მაშველი, რომელიც
                ადამიანის სიცოცხლის გადარჩენას ცდილობს, იღებს დაზარალებულზე
                გარკვეულ პასუხისმგებლობას, რაც ხშირად იწვევს დაძაბულობას
                როგორც დამწყებ, ისე გამოცდილ მეხანძრე-მაშველებში. ასევე
                გამოძახებაზე ყოფნის დროს, პასუხისმგებელი პირი ყველა
                განკარგულების გაცემის დროს დარწმუნებული უნდა იყოს, რომ
                კონკრეტული დავალების შესრულება არ არის დაკავშირებული
                დამატებით საფრთხეებთან, რომელიც მეხანძრე-მაშველის
                ჯანმრთელობას ან/და სიცოცხლეს საფრთხეში ჩააგდებს.
              </p>
            </div>

            <ol className={styles.footnotes}>
              <Footnote n={1}>
                ორგანიზაციული კულტურა - რწმენები, ტრადიციები და
                ღირებულებები, რომლებიც ორგანიზაციის ყველა თანამშრომლისთვის
                საერთო და მეტ-ნაკლებად მისაღებია. ორგანიზაციული კულტურა
                აწესებს სამუშაო სივრცის ნორმებსა და წესებს, რა არის სწორი და
                რა არასწორი, ასევე განსაზღვრავს როლებსა და მოლოდინებს,
                რომელიც თანამშრომლებს ერთმანეთის მიმართ აქვთ.
              </Footnote>
            </ol>
          </div>
        </div>
      </section>

      {/* References */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.heading}>გამოყენებული ლიტერატურა</h2>
          <ul className={styles.refs} lang="en">
            <li>
              Ahola, K., Honkonen, T., Isometsä, E., Kalimo, R., Nykyri, E.,
              Aromaa, A., &amp; Lönnqvist, J. (2005). The relationship between
              job-related burnout and depressive disorders—results from the
              Finnish Health 2000 Study. <em>Journal of Affective Disorders</em>
              , <em>88</em>(1), 55–62.{" "}
              <ExternalLink href="https://doi.org/10.1016/j.jad.2005.06.004" />
            </li>
            <li>
              American Psychological Association. (2023, May 12). Employers
              Need to Focus on Workplace burnout: Here’s Why. Retrieved from
              American Psychological Association website:{" "}
              <ExternalLink href="https://www.apa.org/topics/healthy-workplaces/workplace-burnout" />
            </li>
            <li>
              Cox, T., Griffiths, A., Rial-González, E., European Agency for
              Safety and Health at Work, &amp; Institute of Work, Health &amp;
              Organisations, University of Nottingham Business School. (2000).
              Research on work-related stress. European Agency for Safety and
              Health at Work. Retrieved from{" "}
              <ExternalLink href="https://osha.europa.eu/sites/default/files/TE2800882ENC_-_Research_on_Work-Related_Stress.pdf" />
            </li>
            <li>
              Clinic, C. (2024, October 31). Signs of Job Burnout — and 5 Ways
              To Beat It. Retrieved from Cleveland Clinic website:{" "}
              <ExternalLink href="https://health.clevelandclinic.org/signs-of-job-burnout" />
            </li>
            <li>
              Diestel, S., Cosmar, M., &amp; Schmidt, K.-H. (2013). Burnout and
              impaired cognitive functioning: The role of executive control in
              the performance of cognitive tasks. <em>Work &amp; Stress</em>,{" "}
              <em>27</em>(2), 164–180.{" "}
              <ExternalLink href="https://doi.org/10.1080/02678373.2013.790243" />
            </li>
            <li>
              Galanakis, M., Alexandri, E., Kika, K., Lelekanou, X.,
              Papantonopoulou, M., Stougiannou, D., &amp; Tzani, M. (2020).
              What Is the Source of Occupational Stress and Burnout?{" "}
              <em>Psychology</em>, <em>11</em>(05), 647–662.{" "}
              <ExternalLink href="https://doi.org/10.4236/psych.2020.115044" />
            </li>
            <li>
              Leiter, M. P. (1991). Coping patterns as predictors of burnout:
              The function of control and escapist coping patterns.{" "}
              <em>Journal of Organizational Behavior</em>, <em>12</em>(2),
              123–144.{" "}
              <ExternalLink href="https://doi.org/10.1002/job.4030120205" />
            </li>
            <li>
              Melamed, S., Shirom, A., Toker, S., Berliner, S., &amp; Shapira,
              I. (2006). Burnout and risk of cardiovascular disease: evidence,
              possible causal paths, and promising research directions.{" "}
              <em>Psychological Bulletin</em>, <em>132</em>(3), 327–353.{" "}
              <ExternalLink href="https://doi.org/10.1037/0033-2909.132.3.327" />
            </li>
            <li>
              Pavlos Deligkaris, Efharis Panagopoulou, Montgomery, A., &amp;
              Masoura, E. (2014). Job burnout and cognitive functioning: A
              systematic review.{" "}
              <em>
                An International Journal of Work, Health &amp; Organisations
              </em>
              , <em>28</em>(2), 107–123.{" "}
              <ExternalLink href="https://doi.org/10.1080/02678373.2014.909545" />
            </li>
            <li>
              Swider, B. W., &amp; Zimmerman, R. D. (2010). Born to burnout: A
              meta-analytic path model of personality, job burnout, and work
              outcomes. <em>Journal of Vocational Behavior</em>, <em>76</em>
              (3), 487–506.{" "}
              <ExternalLink href="https://doi.org/10.1016/j.jvb.2010.01.003" />
            </li>
            <li>
              Varma, S. (2025). Preventing Burnout: A Guide to Protecting Your
              Well-Being. Retrieved from Psychiatry.org website:{" "}
              <ExternalLink href="https://www.psychiatry.org/News-room/APA-Blogs/Preventing-Burnout-Protecting-Your-Well-being" />
            </li>
          </ul>
        </div>
      </section>
    </article>
  );
}
