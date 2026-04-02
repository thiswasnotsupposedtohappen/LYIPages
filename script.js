class IndexedDB 
{
    constructor(databasename,Callback) 
    {
        this.db = null;
        var request = window.indexedDB.open(databasename);
        request.onsuccess = (event) =>
        {
            this.db = event.target.result;
            console.log("IndexedDB > constructor : Success");
            if(Callback != undefined)Callback();
        };
        request.onerror = (event) =>
        {
            console.log("IndexedDB > constructor : Failed :", event.target.error);
        };
    }

    VerifyKey(key, Callback) 
    {
        if (!this.db.objectStoreNames.contains(key)) 
        {
            this.db.close();
            const request = window.indexedDB.open(this.db.name, this.db.version + 1);

            request.onupgradeneeded = (event) =>
            {
                this.db = event.target.result;
                console.log("IndexedDB > CreateKey("+key+"): Upgrade");
                this.db.createObjectStore(key);
            };
            
            request.onsuccess = (event) => 
            {
                this.db = event.target.result;
                console.log("IndexedDB > CreateKey("+key+"): Success");
                Callback();
            };
            
            request.onerror = (event) => 
            {
                console.log("IndexedDB > CreateKey("+key+"): Failed", event.target.error);
            };
        }
        else
            Callback();
    }

    GetItem(key, Callback) 
    {
        this.VerifyKey(key, () =>
        {
            const transaction = this.db.transaction([key], 'readonly');
            const store = transaction.objectStore(key);
            const request = store.getAll();
            request.onsuccess = function(event) 
            {
                console.log("IndexedDB > GetItem("+key+") : Success");
                Callback(event.target.result);
            };
            request.onerror = function(event) 
            {
                console.log("IndexedDB > GetItem("+key+") : Failed :", event.target.error);
                Callback(undefined);
            };
        });
    }

    SetItem(key, value, Callback) 
    {
        this.VerifyKey(key, () =>
        {
            var transaction = this.db.transaction([key], "readwrite");
            var objectstore = transaction.objectStore(key);
            var addrequest = objectstore.put(value, key);
            addrequest.onsuccess = function(event) 
            {
                console.log("IndexedDB > SetItem("+key+") : Success");
                if(Callback != undefined)Callback();
            };
            addrequest.onerror = function(event) 
            {
                console.log("IndexedDB > SetItem("+key+") : Failed :", event.target.error);
                if(Callback != undefined)Callback();
            };
        });
    }

    RemoveItem(key, Callback) 
    {
        this.VerifyKey(key, () =>
        {
            const transaction = this.db.transaction([key], 'readwrite');
            transaction.oncomplete = function(event)
            {
                console.log("IndexedDB > RemoveItem("+key+") : Success");
                if(Callback != undefined)Callback();
            };
            transaction.onerror = function(event)
            {
                console.log("IndexedDB > RemoveItem("+key+") : Failed :", event.target.error);
                if(Callback != undefined)Callback();
            };
            const store = transaction.objectStore(key);
            store.delete(key);
        });
    }

    Clear(Callback) 
    {
        this.VerifyKey(key, () =>
        {
            const transaction = this.db.transaction([key], 'readwrite');
            transaction.oncomplete = function(event)
            {
                console.log("IndexedDB > Clear : Success");
                if(Callback != undefined)Callback();
            };
            transaction.onerror = function(event)
            {
                console.log("IndexedDB > Clear : Failed :", event.target.error);
                if(Callback != undefined)Callback();
            };
            const store = transaction.objectStore(key);
            store.clear();
        });
    }
}
function LoadHTMLTemplateDOM(file)
{
    var xhr = new XMLHttpRequest();
    xhr.open("GET", file, false);
    xhr.send();
    if (xhr.status == 200) 
    {
        const reponse = xhr.responseText;
        const domtemplate = new DOMParser().parseFromString(reponse, 'text/html');
        return domtemplate;
    }
    else
        return null;           
}
function LoadHTMLTemplate(id,file)
{
    const domtemplate = LoadHTMLTemplateDOM(hostaddress + "/" + file);
    document.getElementById(id).innerHTML = domtemplate.getElementById(id).innerHTML;
    const scriptelement = document.createElement('script');
    scriptelement.text = domtemplate.querySelector(`#${id} script`).innerHTML;
    document.head.appendChild(scriptelement);
}
function AnimateTextColor(element,speed)
{
    setInterval(function()
    {
        var r,g,b;
        if(this.key >= 0 && this.key < 255)
        {
            r = this.key;
            g = 0;
            b = 255 - this.key;
        }
        else if(this.key >= 255 && this.key < 510)
        {
            r = 255 - (this.key - 255);
            g = this.key - 255;
            b = 0;
        }
        else if(this.key >= 510 && this.key < 765)
        {
            r = 0;
            g = 255 - (this.key - 510);
            b = this.key - 510;
        }
        else
        {
            this.key = 0;
        }
        this.key += 1;

        document.querySelector(element).style.color = "rgb("+r+","+g+","+b+")";
    }, speed);
}

function SlidshowIMG(element,srcarray,speed)
{
    SlidshowIMG.key = 0;
    setInterval(function()
    {
        SlidshowIMG.key += 1;
        if(SlidshowIMG.key >= srcarray.length)
            SlidshowIMG.key = 0;
        document.querySelector(element).src = srcarray[SlidshowIMG.key];
    }, speed);
}
