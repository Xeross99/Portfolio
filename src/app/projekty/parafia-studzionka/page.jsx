import { SparkleIcon } from '@/components/SparkleIcon'
import { PencilIcon } from '@/components/PencilIcon'
import { StackIcon } from '@/components/StackIcon'
import { ProjectLayout } from '@/components/ProjectLayout'
import { Badge, Badges } from '@/components/Badge'
import { ProjectTitle } from '@/components/ProjectTitle'
import { CoverImage } from '@/components/Article'
import parafia from '@/images/parafia-studzionka.png'
import parafiaLogo from '@/images/parafia-logo.png'

export const metadata = {
  title: 'Parafia w Studzionce - strona internetowa parafii',
  description:
    'Strona internetowa Parafii Wniebowzięcia NMP w Studzionce w Ruby on Rails - ogłoszenia, zwiastuny, msze i intencje na najbliższy tydzień, galerie zdjęć i powiadomienia e-mail.',
}

export default function Page() {
  return (
    <ProjectLayout title="Parafia w Studzionce" date="2026-11-22">
      <CoverImage
        image={parafia}
        alt="Strona internetowa Parafii Wniebowzięcia NMP w Studzionce"
        priority
      />

      <ProjectTitle
        logo={parafiaLogo}
        href="https://www.parafiastudzionka.pl"
        tagline={<>Nowa strona parafii z&nbsp;ogłoszeniami i&nbsp;intencjami</>}
      >
        Parafia w&nbsp;Studzionce
      </ProjectTitle>

      <Badges>
        <Badge tech="rails" />
        <Badge tech="tailwind" />
      </Badges>

      <p>
        Strona internetowa Parafii Wniebowzięcia Najświętszej Maryi Panny
        w&nbsp;Studzionce, która zastąpiła starą stronę parafii. Parafianie
        znajdą na niej ogłoszenia, zwiastuny, porządek mszy z&nbsp;intencjami na
        najbliższy tydzień i&nbsp;galerie zdjęć, a&nbsp;parafia sama dodaje
        treści przez prosty panel administracyjny.{' '}
        <a
          href="https://www.parafiastudzionka.pl"
          target="_blank"
          rel="noreferrer"
        >
          Zobacz parafiastudzionka.pl
        </a>
      </p>

      <h3>
        <SparkleIcon /> Jakie problemy rozwiązuje?
      </h3>

      <ul>
        <li>
          Msze święte na najbliższe 7&nbsp;dni od razu na stronie głównej,
          z&nbsp;wyróżnionym dzisiejszym dniem i&nbsp;intencjami na każdy dzień
        </li>
        <li>
          Intencje odczytywane automatycznie ze zwiastuna w&nbsp;PDF - parafia
          tylko je sprawdza i&nbsp;zatwierdza, zamiast przepisywać ręcznie
        </li>
        <li>
          Przy każdej intencji przycisk „Dodaj do kalendarza” - plik kalendarza
          na iPhonie i&nbsp;Macu, Kalendarz Google na Androidzie,
          z&nbsp;przypomnieniem dzień i&nbsp;godzinę przed mszą
        </li>
        <li>
          Ogłoszenia ze zdjęciami, np. plan kolędy z&nbsp;terminami
          i&nbsp;ulicami
        </li>
        <li>
          Zwiastuny do pobrania w&nbsp;PDF, z&nbsp;okładką najnowszego numeru
          i&nbsp;archiwum przeniesionym ze starej strony
        </li>
        <li>Galerie zdjęć z&nbsp;wydarzeń, powiększane jednym kliknięciem</li>
        <li>
          Powiadomienia e-mail o&nbsp;nowych ogłoszeniach, zwiastunach
          i&nbsp;galeriach dla parafian, którzy się zapiszą
        </li>
        <li>
          Informacje o&nbsp;parafii: historia, relikwie, ministranci, szafarze,
          diakonia i&nbsp;organiści, przygotowanie do małżeństwa, ochrona dzieci
          i&nbsp;młodzieży, kontakt z&nbsp;mapą
        </li>
        <li>
          Lista zmarłych parafian z&nbsp;wyszukiwarką po imieniu, nazwisku,
          ulicy albo wieku - działa także bez polskich znaków
        </li>
        <li>
          Stare linki do strony parafii dalej działają i&nbsp;prowadzą
          w&nbsp;nowe miejsca
        </li>
      </ul>

      <h3>
        <StackIcon /> Technologie
      </h3>

      <ul>
        <li>Ruby on Rails - cała aplikacja i&nbsp;panel administracyjny</li>
        <li>Tailwind CSS - wygląd i&nbsp;responsywność</li>
        <li>
          Hotwire (Turbo i&nbsp;Stimulus) - interaktywność bez przeładowań
        </li>
        <li>
          Odczyt tabel intencji z&nbsp;plików PDF (pdf-reader) i&nbsp;zadania
          w&nbsp;tle (Solid Queue)
        </li>
        <li>
          SQLite, codzienna kopia zapasowa bazy w&nbsp;Google Cloud Storage
        </li>
        <li>
          PhotoSwipe - powiększanie zdjęć w&nbsp;galeriach i&nbsp;ogłoszeniach
        </li>
        <li>Wdrożenie przez Kamal na wynajęty serwer, za Cloudflare</li>
      </ul>

      <h3>
        <PencilIcon /> Jak wyglądała praca nad projektem?
      </h3>

      <p>
        Najwięcej pracy wymagały intencje mszalne. Parafia przygotowuje zwiastun
        w&nbsp;Wordzie i&nbsp;publikuje go jako PDF, więc zamiast wpisywać
        intencje drugi raz na stronę, strona sama odczytuje je z&nbsp;tabeli
        w&nbsp;zwiastunie. Żeby odczyt był pewny, sprawdziłem go na całym
        archiwum zwiastunów i&nbsp;poprawiałem kolejne nietypowe przypadki -
        obrócone strony, tabele obok siebie czy pasterkę o&nbsp;północy.
        Odczytane intencje trafiają do panelu jako szkice i&nbsp;pojawiają się
        na stronie dopiero po zatwierdzeniu.
      </p>

      <p>
        Przy przeprowadzce ze starej strony przeniosłem archiwum zwiastunów,
        a&nbsp;stare adresy przekierowałem na nowe podstrony, żeby linki
        i&nbsp;wyniki w&nbsp;Google nie prowadziły donikąd. Wygląd - ciepłe,
        jasne tło, złote ozdobniki i&nbsp;logo z&nbsp;krzyżem w&nbsp;kole -
        pasuje do charakteru parafii, a&nbsp;strona jest wygodna także na
        telefonie.
      </p>
    </ProjectLayout>
  )
}
