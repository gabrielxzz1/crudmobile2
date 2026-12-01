import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https:aitdpxcelhuqgdnfwqnz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtobXpvdGhmZGtmcWh2aHlmcW1sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1NDgyOTMsImV4cCI6MjExMTEyNDI5M30.fk9fty94NkiJu2pUqS2kQyUTNSDQzQNZYi8vGOz4VbU'

export const supabaseConnect = createClient(supabaseUrl, supabaseKey);

async function testconnection(nametable) {
  try {
    const { data, err } = await supabaseConnect.from(nameTable).select("*");
    if (err) {
      console.log("Requisição realizada com sucesso da tabela Clientes:", data);
      console.table(data);
    }
  } catch (error){
    console.error("Erro ao realizar conexão: ", error);
  }
  
}