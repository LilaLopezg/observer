import requests
import time

API_KEY = 'aaaa82893fd3bffcd09c32b67981081c'
base_url_search = 'https://api.elsevier.com/content/search/scopus'


headers = {
    'X-ELS-APIKey': API_KEY,
    'Accept': 'application/json'
}

# Meses agrupados por trimestre
quarters = [
    ["January", "February", "March"],
    ["April", "May", "June"],
    ["July", "August", "September"],
    ["October", "November", "December"]
]

for year in range(1960,1970):
    for i, months in enumerate(quarters, 1):
        uid_set = set()
        print(f'\n🔍 Procesando {year} Q{i}...')

        for month in months:
            query = f'AFFIL(colombia)+AND+PUBDATETXT("{month} {year}")'
            count_per_page = 50
            start = 0

            while True:
                url_search = f'{base_url_search}?query={query}&start={start}&count={count_per_page}'
                resp = requests.get(url_search, headers=headers)
                if resp.status_code != 200:
                    print(f'❌ Error en búsqueda: {resp.status_code}')
                    break

                data = resp.json()
                entries = data.get('search-results', {}).get('entry', [])
                if not entries:
                    break

                for entry in entries:
                    uid = entry.get('dc:identifier', '')
                    if uid:
                        uid_set.add(uid.split(':')[-1])

                total_results = int(data.get('search-results', {}).get('opensearch:totalResults', '0'))
                start += count_per_page
                if start >= total_results:
                    break

            time.sleep(1)  # esperar entre meses

        print(f'Total unique UIDs in {year} Q{i}: {len(uid_set)}')
        time.sleep(3)  # esperar entre trimestres

print('\nScript completed successfully.')