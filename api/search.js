export default async function handler(req, res){
  const { q, lang = 'all' } = req.query
  if(!q) return res.status(400).json({ error: 'Missing q' })
  try{
    const key = process.env.FACTCHECK_API_KEY
    const params = new URLSearchParams({ query: q, key })
    if(lang === 'es') params.set('languageCode','es')
    if(lang === 'en') params.set('languageCode','en')
    const url = `https://factchecktools.googleapis.com/v1alpha1/claims:search?${params.toString()}`
    const fcRes = await fetch(url)
    const data = await fcRes.json()
    res.setHeader('Cache-Control','s-maxage=300, stale-while-revalidate=600')
    return res.status(200).json({ claims: data.claims || [] })
  }catch(e){
    console.error(e)
    return res.status(500).json({ error: 'Upstream error' })
  }
}
