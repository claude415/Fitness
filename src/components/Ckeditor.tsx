import { useState, useEffect, useRef } from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { useInput } from 'react-admin';
import { HeadingElementOption } from '@ckeditor/ckeditor5-heading';

import {
	ClassicEditor,
	AccessibilityHelp,
	Autoformat,
	AutoImage,
	Autosave,
	BlockQuote,
	Bold,
	Essentials,
	Heading,
	ImageBlock,
	ImageCaption,
	ImageInline,
	ImageInsert,
	ImageInsertViaUrl,
	ImageResize,
	ImageStyle,
	ImageTextAlternative,
	ImageToolbar,
	ImageUpload,
	Indent,
	IndentBlock,
	Italic,
	Link,
	LinkImage,
	List,
	ListProperties,
	Markdown,
	MediaEmbed,
	Paragraph,
	PasteFromMarkdownExperimental,
	PasteFromOffice,
	SelectAll,
	SimpleUploadAdapter,
	Table,
	TableCaption,
	TableCellProperties,
	TableColumnResize,
	TableProperties,
	TableToolbar,
	TextTransformation,
	TodoList,
	Underline,
	Undo
} from 'ckeditor5';

import 'ckeditor5/ckeditor5.css';

// import './App.css';

// const  DOMAIN = ''

export default function RichTextInput({ source, ...rest }: { source: string }) {
	const editorContainerRef = useRef(null);
	const editorRef = useRef(null);
	const [isLayoutReady, setIsLayoutReady] = useState(false);

	useEffect(() => {
		setIsLayoutReady(true);

		return () => setIsLayoutReady(false);
	}, []);
  const { field } = useInput({ source, ...rest });

	const editorConfig = {
		toolbar: {
			items: [
				'undo',
				'redo',
				'|',
				'heading',
				'|',
				'bold',
				'italic',
				'underline',
				'|',
				'link',
				'insertImage',
				'mediaEmbed',
				'insertTable',
				'blockQuote',
				'|',
				'bulletedList',
				'numberedList',
				'todoList',
				'outdent',
				'indent'
			],
			shouldNotGroupWhenFull: false
		},
		plugins: [
			AccessibilityHelp,
			Autoformat,
			AutoImage,
			Autosave,
			BlockQuote,
			Bold,
			Essentials,
			Heading,
			ImageBlock,
			ImageCaption,
			ImageInline,
			ImageInsert,
			ImageInsertViaUrl,
			ImageResize,
			ImageStyle,
			ImageTextAlternative,
			ImageToolbar,
			ImageUpload,
			Indent,
			IndentBlock,
			Italic,
			Link,
			LinkImage,
			List,
			ListProperties,
			Markdown,
			MediaEmbed,
			Paragraph,
			PasteFromMarkdownExperimental,
			PasteFromOffice,
			SelectAll,
			SimpleUploadAdapter,
			Table,
			TableCaption,
			TableCellProperties,
			TableColumnResize,
			TableProperties,
			TableToolbar,
			TextTransformation,
			TodoList,
			Underline,
			Undo
		],
		heading: {
			options: [
				// {
				// 	model: 'paragraph' as HeadingElementOption['model'],
				// 	title: 'Paragraph',
				// 	class: 'ck-heading_paragraph'
				// },
				{
					model: 'heading1' as HeadingElementOption['model'],
					view: 'h1',
					title: 'Heading 1',
					class: 'ck-heading_heading1'
				},
				{
					model: 'heading2' as HeadingElementOption['model'],
					view: 'h2',
					title: 'Heading 2',
					class: 'ck-heading_heading2'
				},
				{
					model: 'heading3' as HeadingElementOption['model'],
					view: 'h3',
					title: 'Heading 3',
					class: 'ck-heading_heading3'
				},
				{
					model: 'heading4' as HeadingElementOption['model'],
					view: 'h4',
					title: 'Heading 4',
					class: 'ck-heading_heading4'
				},
				{
					model: 'heading5' as HeadingElementOption['model'],
					view: 'h5',
					title: 'Heading 5',
					class: 'ck-heading_heading5'
				},
				{
					model: 'heading6' as HeadingElementOption['model'],
					view: 'h6',
					title: 'Heading 6',
					class: 'ck-heading_heading6'
				}
			]
		},
		image: {
			toolbar: [
				'toggleImageCaption',
				'imageTextAlternative',
				'|',
				'imageStyle:inline',
				'imageStyle:wrapText',
				'imageStyle:breakText',
				'|',
				'resizeImage'
			]
		},
		initialData: field.value,
		link: {
			addTargetToExternalLinks: true,
			defaultProtocol: 'https://',
			decorators: {
				toggleDownloadable: {
					mode: 'manual' as 'manual', // skip ts error ...
					label: 'Downloadable',
					attributes: {
						download: 'file'
					}
				}
			}
		},
		list: {
			properties: {
				styles: true,
				startIndex: true,
				reversed: true
			}
		},
		placeholder: 'Type or paste your content here!',
		table: {
			contentToolbar: ['tableColumn', 'tableRow', 'mergeTableCells', 'tableProperties', 'tableCellProperties']
		},
    mediaEmbed: {
      elementName: "o-embed",
    },
    simpleUpload: {
      // The URL that the images are uploaded to.
      // uploadUrl: DOMAIN
      //   ? `${DOMAIN}/v1/uploads`
      //   : "http://localhost:3000/api/v1/uploads",
			uploadUrl: '/admin/api/ckeditor',
			// uploadUrl: 'http://localhost:3000/upload',

      // Enable the XMLHttpRequest.withCredentials property.
      withCredentials: false,

      // Headers sent along with the XMLHttpRequest to the upload server.
      // headers: JSON.parse(localStorage.getItem("auth")),
			headers: (() => {
				type ICustomHeader = 'access-token' | 'token-type' | 'client' | 'expiry' | 'uid';
				// eslint-disable-next-line no-unused-vars
				let authInfo: { [prop in ICustomHeader]: string } = {
					'access-token': '',
					'token-type': '',
					client: '',
					expiry: '',
					uid: '',
				}

				try {
					authInfo = JSON.parse(localStorage.getItem('user') as string).headers
				} catch(e) {
					// do nothing
				}

				return authInfo
			})()
    },
	};

	return (
		<div>
			<div className="main-container">
				<div className="editor-container editor-container_classic-editor" ref={editorContainerRef}>
					<div className="editor-container__editor">
						<div ref={editorRef}>{isLayoutReady && 
              <CKEditor 
                editor={ClassicEditor} 
                config={editorConfig} 
                onChange={(event, editor) => {
                  const data = editor.getData();
                  editor.getData({ trim: 'empty' })
                  if (typeof data === 'string') {
                    field.onChange(data);
                  }
                }}
              />}
            </div>
					</div>
				</div>
			</div>
		</div>
	);
}
